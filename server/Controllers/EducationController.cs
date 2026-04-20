using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Models;
using server.Data;

namespace server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EducationController : ControllerBase
{
    private readonly AppDbContext _context;
    public EducationController(AppDbContext context) => _context = context;

    [HttpGet("{profileId}")]
    public async Task<ActionResult<IEnumerable<Education>>> GetEducation(int profileId) =>
        await _context.Educations.Where(e => e.ProfileId == profileId).ToListAsync();

    [HttpPost]
    public async Task<ActionResult<Education>> AddEducation(Education education)
    {
        _context.Educations.Add(education);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetEducation), new { profileId = education.ProfileId }, education);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateEducation(int id, Education education)
    {
        if (id != education.Id) return BadRequest();
        _context.Entry(education).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteEducation(int id)
    {
        var education = await _context.Educations.FindAsync(id);
        if (education == null) return NotFound();
        _context.Educations.Remove(education);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}