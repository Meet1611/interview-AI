using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Models;
using server.Data;

namespace server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SpecialtiesController : ControllerBase
{
    private readonly AppDbContext _context;
    public SpecialtiesController(AppDbContext context) => _context = context;

    [HttpGet("{profileId}")]
    public async Task<ActionResult<IEnumerable<Specialty>>> GetSpecialties(int profileId) =>
        await _context.Specialties.Where(s => s.ProfileId == profileId).ToListAsync();

    [HttpPost]
    public async Task<ActionResult<Specialty>> AddSpecialty(Specialty specialty)
    {
        _context.Specialties.Add(specialty);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetSpecialties), new { profileId = specialty.ProfileId }, specialty);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateSpecialty(int id, Specialty specialty)
    {
        if (id != specialty.Id) return BadRequest();
        _context.Entry(specialty).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteSpecialty(int id)
    {
        var specialty = await _context.Specialties.FindAsync(id);
        if (specialty == null) return NotFound();
        _context.Specialties.Remove(specialty);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}