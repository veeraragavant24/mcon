
using System.Security.Cryptography;
using System.Text;
using MCON.Api.Data;
using MCON.Api.DTOs;
using MCON.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MCON.Api.Controllers;

[ApiController]
[Route("api/admin/setup")]
[AllowAnonymous]
public class AdminSetupController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly IConfiguration _configuration;
    private readonly PasswordHasher<AdminUser> _passwordHasher;

    public AdminSetupController(
        ApplicationDbContext context,
        IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
        _passwordHasher = new PasswordHasher<AdminUser>();
    }

    [HttpPost]
    public async Task<IActionResult> CreateAdmin(
        [FromBody] AdminSetupRequest request)
    {
        var configuredKey = _configuration["AdminSetup:Key"];

        if (string.IsNullOrWhiteSpace(configuredKey))
        {
            return StatusCode(503, new
            {
                message = "Admin setup is disabled."
            });
        }

        var suppliedBytes = Encoding.UTF8.GetBytes(request.SetupKey);
        var expectedBytes = Encoding.UTF8.GetBytes(configuredKey);

        if (suppliedBytes.Length != expectedBytes.Length ||
            !CryptographicOperations.FixedTimeEquals(
                suppliedBytes, expectedBytes))
        {
            return Unauthorized(new
            {
                message = "Invalid setup key."
            });
        }

        if (await _context.AdminUsers.AnyAsync())
        {
            return Conflict(new
            {
                message = "An administrator already exists."
            });
        }

        var admin = new AdminUser
        {
            UserId = request.UserId.Trim(),
            Name = request.Name.Trim()
        };

        admin.PasswordHash = _passwordHasher.HashPassword(
            admin,
            request.Password
        );

        _context.AdminUsers.Add(admin);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Administrator account created successfully."
        });
    }
}

