using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace server.Models;

public class Experience
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int ExperienceId { get; set; }

    [Required]
    [ForeignKey("UserProfile")]
    public int ProfileId { get; set; }
    public UserProfile UserProfile { get; set; }

    public string? JobTitle { get; set; }
    public string? Company { get; set; }
    public string? Year { get; set; }
    public string? Description { get; set; }
}
