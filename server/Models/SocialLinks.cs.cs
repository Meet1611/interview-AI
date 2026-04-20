using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace server.Models;

public class SocialLink
{
    [Key]
    [Column("SocialLinkId")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Required]
    [ForeignKey("UserProfile")]
    public int ProfileId { get; set; }
    public UserProfile UserProfile { get; set; }

    [Required]
    [MaxLength(50)]
    public string Platform { get; set; }

    [Required]
    [MaxLength(200)]
    public string Url { get; set; }
}
