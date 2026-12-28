
using MCON.Api.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MCON.Api.Controllers;

[ApiController]
[Route("api/news-events")]
[AllowAnonymous]
public class NewsEventsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public NewsEventsController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET: api/news-events
    // Returns only published news and events.
    [HttpGet]
    public async Task<IActionResult> GetPublished()
    {
        var items = await _context.NewsEvents
            .AsNoTracking()
            .Where(x => x.IsPublished)
            .OrderByDescending(x => x.EventDate)
            .Select(x => new
            {
                id = x.Id,
                title = x.Title,
                description = x.Content,
                category = x.Type,
                eventDate = x.EventDate,
                mediaUrl = x.ImageUrl,
                mediaType = x.MediaType,
                isFeatured = x.IsFeatured,
                isPublished = x.IsPublished
            })
            .ToListAsync();

        return Ok(items);
    }
}
