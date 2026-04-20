using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Models;
using server.Data;

namespace server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ExperienceController : ControllerBase
{
    private readonly AppDbContext _context;
    public ExperienceController(AppDbContext context) => _context = context;

    [HttpGet("{profileId}")]
    public async Task<ActionResult<IEnumerable<Experience>>> GetExperience(int profileId) =>
        await _context.Experiences.Where(e => e.ProfileId == profileId).ToListAsync();

    [HttpPost]
    public async Task<ActionResult<Experience>> AddExperience(Experience experience)
    {
        _context.Experiences.Add(experience);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetExperience), new { profileId = experience.ProfileId }, experience);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateExperience(int id, Experience experience)
    {
        if (id != experience.ExperienceId) return BadRequest();
        _context.Entry(experience).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteExperience(int id)
    {
        var experience = await _context.Experiences.FindAsync(id);
        if (experience == null) return NotFound();
        _context.Experiences.Remove(experience);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}