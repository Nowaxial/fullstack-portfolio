using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DevPortfolio.API.Data;
using DevPortfolio.API.Models;

namespace DevPortfolio.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ExperienceController(AppDbContext context) : ControllerBase
{
    // GET: api/experience
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Experience>>> GetExperiences()
    {
        return await context.Experiences.ToListAsync();
    }

    // POST: api/experience
    [HttpPost]
    public async Task<ActionResult<Experience>> PostExperience(Experience experience)
    {
        context.Experiences.Add(experience);
        await context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetExperiences), new { id = experience.Id }, experience);
    }

    // POST: api/experience/bulk
    [HttpPost("bulk")]
    public async Task<ActionResult<IEnumerable<Experience>>> PostExperiences(IEnumerable<Experience> experiences)
    {
        context.Experiences.AddRange(experiences);
        await context.SaveChangesAsync();
        return Ok(experiences);
    }
}
