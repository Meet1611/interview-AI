using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Models;
using server.Data;

namespace server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SkillsController : ControllerBase
{
    private readonly AppDbContext _context;
    public SkillsController(AppDbContext context) => _context = context;

    [HttpGet("{profileId}")]
    public async Task<ActionResult<IEnumerable<Skill>>> GetSkills(int profileId) =>
        await _context.Skills.Where(s => s.ProfileId == profileId).ToListAsync();

    [HttpPost]
    public async Task<ActionResult<Skill>> AddSkill(Skill skill)
    {
        _context.Skills.Add(skill);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetSkills), new { profileId = skill.ProfileId }, skill);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateSkill(int id, Skill skill)
    {
        if (id != skill.Id) return BadRequest();
        _context.Entry(skill).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteSkill(int id)
    {
        var skill = await _context.Skills.FindAsync(id);
        if (skill == null) return NotFound();
        _context.Skills.Remove(skill);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}