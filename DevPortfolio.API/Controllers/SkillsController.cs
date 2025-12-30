using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DevPortfolio.API.Data;
using DevPortfolio.API.Models;

namespace DevPortfolio.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SkillsController(AppDbContext context) : ControllerBase
{
    // GET: api/skills
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Skill>>> GetSkills()
    {
        return await context.Skills.ToListAsync();
    }

    // POST: api/skills
    [HttpPost]
    public async Task<ActionResult<Skill>> PostSkill(Skill skill)
    {
        context.Skills.Add(skill);
        await context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetSkills), new { id = skill.Id }, skill);
    }

    // POST: api/skills/bulk
    [HttpPost("bulk")]
    public async Task<ActionResult<IEnumerable<Skill>>> PostSkills(IEnumerable<Skill> skills)
    {
        context.Skills.AddRange(skills);
        await context.SaveChangesAsync();
        return Ok(skills);
    }
}
