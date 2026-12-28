
using MCON.Api.Data;
using MCON.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MCON.Api.Controllers;

[ApiController]
[Route("api/admin/news-events")]
[Authorize(Roles = "Admin")]
public class AdminNewsEventsController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly IWebHostEnvironment _environment;

   private const long MaxImageSize = 10 * 1024 * 1024;
private const long MaxVideoSize = 250 * 1024 * 1024;
private const long MaxRequestSize = 260 * 1024 * 1024;

    public AdminNewsEventsController(
        ApplicationDbContext context,
        IWebHostEnvironment environment)
    {
        _context = context;
        _environment = environment;
    }

    // GET: api/admin/news-events
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var items = await _context.NewsEvents
            .AsNoTracking()
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => new
            {
                id = x.Id,
                title = x.Title,
                description = x.Content,
                category = x.Type,
                eventDate = x.EventDate,
                mediaUrl = x.ImageUrl,
                mediaType = x.MediaType,
                isPublished = x.IsPublished,
                isFeatured = x.IsFeatured
            })
            .ToListAsync();

        return Ok(items);
    }

    // POST: api/admin/news-events
    [HttpPost]
[RequestSizeLimit(MaxRequestSize)]
    public async Task<IActionResult> Create(
        [FromForm] NewsEventForm request)
    {
        var validation = ValidateRequest(request);

        if (validation != null)
            return BadRequest(new { message = validation });

        string? mediaUrl = null;
        string? mediaType = null;

        if (request.Media != null)
        {
            var upload = await SaveMedia(request.Media);

            if (!upload.Success)
                return BadRequest(new { message = upload.Error });

            mediaUrl = upload.Url;
            mediaType = upload.MediaType;
        }

        var item = new NewsEvent
        {
            Title = request.Title.Trim(),
            Content = request.Description.Trim(),
            Excerpt = request.Description.Trim().Length > 500
                ? request.Description.Trim()[..500]
                : request.Description.Trim(),
            Type = request.Category,
            EventDate = request.EventDate ?? DateTime.UtcNow,
            ImageUrl = mediaUrl,
            MediaType = mediaType,
            IsFeatured = request.IsFeatured,
            IsPublished = request.IsPublished,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _context.NewsEvents.Add(item);
        await _context.SaveChangesAsync();

        return Ok(new { message = "News or event created successfully.", id = item.Id });
    }

    // PUT: api/admin/news-events/{id}
    [HttpPut("{id:int}")]
[RequestSizeLimit(MaxRequestSize)]
    public async Task<IActionResult> Update(
        int id,
        [FromForm] NewsEventForm request)
    {
        var item = await _context.NewsEvents.FindAsync(id);

        if (item == null)
            return NotFound(new { message = "News or event not found." });

        var validation = ValidateRequest(request);

        if (validation != null)
            return BadRequest(new { message = validation });

        if (request.Media != null)
        {
            var upload = await SaveMedia(request.Media);

            if (!upload.Success)
                return BadRequest(new { message = upload.Error });

            DeleteMedia(item.ImageUrl);

            item.ImageUrl = upload.Url;
            item.MediaType = upload.MediaType;
        }

        item.Title = request.Title.Trim();
        item.Content = request.Description.Trim();
        item.Excerpt = request.Description.Trim().Length > 500
            ? request.Description.Trim()[..500]
            : request.Description.Trim();
        item.Type = request.Category;
        item.EventDate = request.EventDate ?? item.EventDate;
        item.IsFeatured = request.IsFeatured;
        item.IsPublished = request.IsPublished;
        item.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return Ok(new { message = "News or event updated successfully." });
    }

    // DELETE: api/admin/news-events/{id}
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _context.NewsEvents.FindAsync(id);

        if (item == null)
            return NotFound(new { message = "News or event not found." });

        DeleteMedia(item.ImageUrl);

        _context.NewsEvents.Remove(item);
        await _context.SaveChangesAsync();

        return Ok(new { message = "News or event deleted successfully." });
    }

    // PATCH: api/admin/news-events/{id}/publish
    [HttpPatch("{id:int}/publish")]
    public async Task<IActionResult> Publish(
        int id,
        [FromBody] PublishRequest request)
    {
        var item = await _context.NewsEvents.FindAsync(id);

        if (item == null)
            return NotFound(new { message = "News or event not found." });

        item.IsPublished = request.IsPublished;
        item.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Publish status updated successfully.",
            isPublished = item.IsPublished
        });
    }

    private static string? ValidateRequest(NewsEventForm request)
    {
        if (string.IsNullOrWhiteSpace(request.Title))
            return "Title is required.";

        if (request.Title.Trim().Length > 250)
            return "Title cannot exceed 250 characters.";

        if (string.IsNullOrWhiteSpace(request.Description))
            return "Description is required.";

        if (request.Category != "News" && request.Category != "Event")
            return "Category must be News or Event.";

        if (request.Media == null)
            return null;

        var extension = Path.GetExtension(request.Media.FileName).ToLowerInvariant();

        var allowed = new Dictionary<string, string>
        {
            [".jpg"] = "image/jpeg",
            [".jpeg"] = "image/jpeg",
            [".png"] = "image/png",
            [".webp"] = "image/webp",
            [".mp4"] = "video/mp4",
            [".webm"] = "video/webm"
        };

        if (!allowed.TryGetValue(extension, out var expectedMime))
            return "Only JPG, PNG, WEBP, MP4 and WEBM files are allowed.";

        if (!string.Equals(request.Media.ContentType, expectedMime,
            StringComparison.OrdinalIgnoreCase))
            return "The uploaded file type does not match its extension.";

        var isVideo = extension == ".mp4" || extension == ".webm";
        var maxSize = isVideo ? MaxVideoSize : MaxImageSize;

        if (request.Media.Length <= 0 || request.Media.Length > maxSize)
            return isVideo
                ? "Video size must not exceed 100 MB."
                : "Image size must not exceed 10 MB.";

        return null;
    }

    private async Task<(bool Success, string? Url, string? MediaType, string? Error)>
        SaveMedia(IFormFile file)
    {
        var extension = Path.GetExtension(file.FileName).ToLowerInvariant();

        var isVideo = extension == ".mp4" || extension == ".webm";
        var folder = Path.Combine(
            _environment.WebRootPath ?? Path.Combine(_environment.ContentRootPath, "wwwroot"),
            "uploads",
            "news-events"
        );

        Directory.CreateDirectory(folder);

        var fileName = $"{Guid.NewGuid():N}{extension}";
        var filePath = Path.Combine(folder, fileName);

        try
        {
            await using var stream = new FileStream(filePath, FileMode.CreateNew);
            await file.CopyToAsync(stream);

            return (
                true,
                $"/uploads/news-events/{fileName}",
                isVideo ? "video" : "image",
                null
            );
        }
        catch
        {
            if (System.IO.File.Exists(filePath))
                System.IO.File.Delete(filePath);

            return (false, null, null, "Unable to save the uploaded media.");
        }
    }

    private void DeleteMedia(string? mediaUrl)
    {
        if (string.IsNullOrWhiteSpace(mediaUrl))
            return;

        const string prefix = "/uploads/news-events/";

        if (!mediaUrl.StartsWith(prefix, StringComparison.Ordinal))
            return;

        var fileName = mediaUrl[prefix.Length..];

        if (fileName != Path.GetFileName(fileName))
            return;

        var root = _environment.WebRootPath
            ?? Path.Combine(_environment.ContentRootPath, "wwwroot");

        var filePath = Path.Combine(root, "uploads", "news-events", fileName);

        if (System.IO.File.Exists(filePath))
            System.IO.File.Delete(filePath);
    }
}

public class NewsEventForm
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Category { get; set; } = "News";
    public DateTime? EventDate { get; set; }
    public bool IsFeatured { get; set; }
    public bool IsPublished { get; set; }
    public IFormFile? Media { get; set; }
}

public class PublishRequest
{
    public bool IsPublished { get; set; }
}
