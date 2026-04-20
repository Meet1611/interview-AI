using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Models;
using server.Data;

namespace server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LanguagesController : ControllerBase
{
    private readonly AppDbContext _context;
    public LanguagesController(AppDbContext context) => _context = context;

    [HttpGet("{profileId}")]
    public async Task<ActionResult<IEnumerable<Language>>> GetLanguages(int profileId) =>
        await _context.Languages.Where(l => l.ProfileId == profileId).ToListAsync();

    [HttpPost]
    public async Task<ActionResult<Language>> AddLanguage(Language language)
    {
        _context.Languages.Add(language);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetLanguages), new { profileId = language.ProfileId }, language);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateLanguage(int id, Language language)
    {
        if (id != language.Id) return BadRequest();
        _context.Entry(language).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteLanguage(int id)
    {
        var language = await _context.Languages.FindAsync(id);
        if (language == null) return NotFound();
        _context.Languages.Remove(language);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}