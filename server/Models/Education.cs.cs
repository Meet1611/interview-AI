using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace server.Models;

public class Education
{
    [Key]
    [Column("EducationId")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Required]
    [ForeignKey("UserProfile")]
    public int ProfileId { get; set; }
    public UserProfile UserProfile { get; set; }

    [Required]
    [MaxLength(500)]
    public string Degree { get; set; }

    public string? Institute { get; set; }
    public string? Year { get; set; }
}
