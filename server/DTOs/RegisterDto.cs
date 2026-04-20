using System.ComponentModel.DataAnnotations;

namespace server.DTOs;

public class RegisterDto
{

    [Required, MinLength(3)]
    public string Name { get; set; }

    [Required, EmailAddress]
    public string Email { get; set; }

    [Required, MinLength(6)]
    public string Password { get; set; }

    public int? RoleId { get; set; }
   
}
