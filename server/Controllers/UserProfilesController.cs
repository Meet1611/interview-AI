using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Models;
using server.Data;

namespace server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UserProfilesController : ControllerBase
{
    private readonly AppDbContext _context;
    public UserProfilesController(AppDbContext context) => _context = context;

    [HttpGet("{userId}")]
    public async Task<ActionResult<UserProfile>> GetProfile(int userId)
    {
        var profile = await _context.UserProfiles
            .FirstOrDefaultAsync(p => p.UserId == userId);
        return profile == null ? NotFound() : profile;
    }

    [HttpPost]
    public async Task<ActionResult<UserProfile>> CreateProfile(UserProfile profile)
    {
        _context.UserProfiles.Add(profile);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetProfile), new { userId = profile.UserId }, profile);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateProfile(int id, UserProfile profile)
    {
        if (id != profile.Id) return BadRequest();
        _context.Entry(profile).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProfile(int id)
    {
        var profile = await _context.UserProfiles.FindAsync(id);
        if (profile == null) return NotFound();
        _context.UserProfiles.Remove(profile);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}