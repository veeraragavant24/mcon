
using System.ComponentModel.DataAnnotations;

namespace MCON.Api.DTOs;

public class AdminSetupRequest
{
    [Required]
    public string SetupKey { get; set; } = string.Empty;

    [Required]
    [StringLength(100, MinimumLength = 3)]
    public string UserId { get; set; } = string.Empty;

    [Required]
    [StringLength(150, MinimumLength = 3)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [StringLength(128, MinimumLength = 12)]
    public string Password { get; set; } = string.Empty;
}
