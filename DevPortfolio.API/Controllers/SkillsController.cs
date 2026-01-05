using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DevPortfolio.API.Data;
using DevPortfolio.API.Models;
using Microsoft.AspNetCore.Authorization;

namespace DevPortfolio.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SkillsController(AppDbContext context) : ControllerBase
{
    // GET: api/skills (public)
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Skill>>> GetSkills()
    {
        return await context.Skills.ToListAsync();
    }

    // GET: api/skills/{id} (public)
    [HttpGet("{id}")]
    public async Task<ActionResult<Skill>> GetSkill(int id)
    {
        var skill = await context.Skills.FindAsync(id);
        return skill == null ? NotFound() : skill;
    }

    // POST: api/skills (protected)
    [HttpPost]
    [Authorize]
    public async Task<ActionResult<Skill>> PostSkill(Skill skill)
    {
        context.Skills.Add(skill);
        await context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetSkill), new { id = skill.Id }, skill);
    }

    // PUT: api/skills/{id} (protected)
    [HttpPut("{id}")]
    [Authorize]
    public async Task<IActionResult> PutSkill(int id, Skill skill)
    {
        if (id != skill.Id) return BadRequest();
        
        context.Entry(skill).State = EntityState.Modified;
        
        try
        {
            await context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!await context.Skills.AnyAsync(e => e.Id == id))
                return NotFound();
            throw;
        }
        
        return NoContent();
    }

    // DELETE: api/skills/{id} (protected)
    [HttpDelete("{id}")]
    [Authorize]
    public async Task<IActionResult> DeleteSkill(int id)
    {
        var skill = await context.Skills.FindAsync(id);
        if (skill == null) return NotFound();
        
        context.Skills.Remove(skill);
        await context.SaveChangesAsync();
        
        return NoContent();
    }

    // Bulk operations (protected)
    [HttpPost("bulk")]
    [Authorize]
    public async Task<ActionResult<IEnumerable<Skill>>> PostSkills(IEnumerable<Skill> skills)
    {
        context.Skills.AddRange(skills);
        await context.SaveChangesAsync();
        return Ok(skills);
    }

    [HttpPut("bulk")]
    [Authorize]
    public async Task<IActionResult> PutSkills(IEnumerable<Skill> skills)
    {
        context.Skills.UpdateRange(skills);
        await context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("bulk")]
    [Authorize]
    public async Task<IActionResult> DeleteSkills(IEnumerable<int> ids)
    {
        var skills = await context.Skills.Where(s => ids.Contains(s.Id)).ToListAsync();
        context.Skills.RemoveRange(skills);
        await context.SaveChangesAsync();
        return NoContent();
    }
}
