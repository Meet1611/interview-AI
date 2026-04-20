using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Models;
using server.Data;

namespace server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SocialLinksController : ControllerBase
{
    private readonly AppDbContext _context;
    public SocialLinksController(AppDbContext context) => _context = context;

    [HttpGet("{profileId}")]
    public async Task<ActionResult<IEnumerable<SocialLink>>> GetSocialLinks(int profileId) =>
        await _context.SocialLinks.Where(s => s.ProfileId == profileId).ToListAsync();

    [HttpPost]
    public async Task<ActionResult<SocialLink>> AddSocialLink(SocialLink socialLink)
    {
        _context.SocialLinks.Add(socialLink);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetSocialLinks), new { profileId = socialLink.ProfileId }, socialLink);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateSocialLink(int id, SocialLink socialLink)
    {
        if (id != socialLink.Id) return BadRequest();
        _context.Entry(socialLink).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteSocialLink(int id)
    {
        var socialLink = await _context.SocialLinks.FindAsync(id);
        if (socialLink == null) return NotFound();
        _context.SocialLinks.Remove(socialLink);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}