using Microsoft.EntityFrameworkCore;
using server.Models;

namespace server.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users { get; set; }
    public DbSet<GoogleUser> GoogleUsers { get; set; }
    public DbSet<UserProfile> UserProfiles { get; set; }
    public DbSet<Language> Languages { get; set; }
    public DbSet<Specialty> Specialties { get; set; }
    public DbSet<Education> Educations { get; set; }
    public DbSet<Experience> Experiences { get; set; }
    public DbSet<Skill> Skills { get; set; }
    public DbSet<SocialLink> SocialLinks { get; set; }
}