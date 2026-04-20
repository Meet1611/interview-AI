using System.ComponentModel.DataAnnotations;

namespace server.Models;

public class User
{
    public int Id { get; set; }

    [Required, MinLength(3)]
    public string Name { get; set; }
    [Required, EmailAddress]
    public string Email { get; set; }

    [Required]
    public string PasswordHash { get; set; }

    public int? RoleId { get; set; }
}