
using System.ComponentModel.DataAnnotations;

namespace MCON.Api.DTOs;

public class LoginRequest
{
    [Required]
    public string UserId { get; set; } = string.Empty;

    [Required]
    public string Password { get; set; } = string.Empty;
}
