using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DevPortfolio.API.Data;
using DevPortfolio.API.Models;
using Microsoft.AspNetCore.Authorization;

namespace DevPortfolio.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProjectsController(AppDbContext context) : ControllerBase
{
    // GET: api/projects (public)
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Project>>> GetProjects()
    {
        return await context.Projects.ToListAsync();
    }

    // GET: api/projects/{id} (public)
    [HttpGet("{id}")]
    public async Task<ActionResult<Project>> GetProject(int id)
    {
        var project = await context.Projects.FindAsync(id);
        return project == null ? NotFound() : project;
    }

    // POST: api/projects (protected)
    [HttpPost]
    [Authorize]
    public async Task<ActionResult<Project>> PostProject(Project project)
    {
        context.Projects.Add(project);
        await context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetProject), new { id = project.Id }, project);
    }

    // PUT: api/projects/{id} (protected)
    [HttpPut("{id}")]
    [Authorize]
    public async Task<IActionResult> PutProject(int id, Project project)
    {
        if (id != project.Id) return BadRequest();
        
        context.Entry(project).State = EntityState.Modified;
        
        try
        {
            await context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!await context.Projects.AnyAsync(e => e.Id == id))
                return NotFound();
            throw;
        }
        
        return NoContent();
    }

    // DELETE: api/projects/{id} (protected)
    [HttpDelete("{id}")]
    [Authorize]
    public async Task<IActionResult> DeleteProject(int id)
    {
        var project = await context.Projects.FindAsync(id);
        if (project == null) return NotFound();
        
        context.Projects.Remove(project);
        await context.SaveChangesAsync();
        
        return NoContent();
    }

    // Bulk operations (protected)
    [HttpPost("bulk")]
    [Authorize]
    public async Task<ActionResult<IEnumerable<Project>>> PostProjects(IEnumerable<Project> projects)
    {
        context.Projects.AddRange(projects);
        await context.SaveChangesAsync();
        return Ok(projects);
    }

    [HttpPut("bulk")]
    [Authorize]
    public async Task<IActionResult> PutProjects(IEnumerable<Project> projects)
    {
        context.Projects.UpdateRange(projects);
        await context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("bulk")]
    [Authorize]
    public async Task<IActionResult> DeleteProjects(IEnumerable<int> ids)
    {
        var projects = await context.Projects.Where(p => ids.Contains(p.Id)).ToListAsync();
        context.Projects.RemoveRange(projects);
        await context.SaveChangesAsync();
        return NoContent();
    }
}
