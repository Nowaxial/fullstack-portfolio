using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DevPortfolio.API.Data;
using DevPortfolio.API.Models;
using Microsoft.AspNetCore.Authorization;

namespace DevPortfolio.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ExperienceController(AppDbContext context) : ControllerBase
{
    // GET: api/experience (public)
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Experience>>> GetExperiences()
    {
        return await context.Experiences.ToListAsync();
    }

    // GET: api/experience/{id} (public)
    [HttpGet("{id}")]
    public async Task<ActionResult<Experience>> GetExperience(int id)
    {
        var experience = await context.Experiences.FindAsync(id);
        return experience == null ? NotFound() : experience;
    }

    // POST: api/experience (protected)
    [HttpPost]
    [Authorize]
    public async Task<ActionResult<Experience>> PostExperience(Experience experience)
    {
        context.Experiences.Add(experience);
        await context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetExperience), new { id = experience.Id }, experience);
    }

    // PUT: api/experience/{id} (protected)
    [HttpPut("{id}")]
    [Authorize]
    public async Task<IActionResult> PutExperience(int id, Experience experience)
    {
        if (id != experience.Id) return BadRequest();
        
        context.Entry(experience).State = EntityState.Modified;
        
        try
        {
            await context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!await context.Experiences.AnyAsync(e => e.Id == id))
                return NotFound();
            throw;
        }
        
        return NoContent();
    }

    // DELETE: api/experience/{id} (protected)
    [HttpDelete("{id}")]
    [Authorize]
    public async Task<IActionResult> DeleteExperience(int id)
    {
        var experience = await context.Experiences.FindAsync(id);
        if (experience == null) return NotFound();
        
        context.Experiences.Remove(experience);
        await context.SaveChangesAsync();
        
        return NoContent();
    }

    // Bulk operations (protected)
    [HttpPost("bulk")]
    [Authorize]
    public async Task<ActionResult<IEnumerable<Experience>>> PostExperiences(IEnumerable<Experience> experiences)
    {
        context.Experiences.AddRange(experiences);
        await context.SaveChangesAsync();
        return Ok(experiences);
    }

    [HttpPut("bulk")]
    [Authorize]
    public async Task<IActionResult> PutExperiences(IEnumerable<Experience> experiences)
    {
        context.Experiences.UpdateRange(experiences);
        await context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("bulk")]
    [Authorize]
    public async Task<IActionResult> DeleteExperiences(IEnumerable<int> ids)
    {
        var experiences = await context.Experiences.Where(e => ids.Contains(e.Id)).ToListAsync();
        context.Experiences.RemoveRange(experiences);
        await context.SaveChangesAsync();
        return NoContent();
    }
}
