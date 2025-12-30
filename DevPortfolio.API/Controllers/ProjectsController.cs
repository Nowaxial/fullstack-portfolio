using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DevPortfolio.API.Data;
using DevPortfolio.API.Models;
namespace DevPortfolio.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProjectsController(AppDbContext context) : ControllerBase
{
    
    
    // GET: api/projects
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Project>>> GetProjects()
    {
        return await context.Projects.ToListAsync();
    }
    // POST: api/projects
    [HttpPost]
    public async Task<ActionResult<Project>> PostProject(Project project)
    {
        context.Projects.Add(project);
        await context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetProjects), new { id = project.Id }, project);
    }

    // POST: api/projects/bulk
    [HttpPost("bulk")]
    public async Task<ActionResult<IEnumerable<Project>>> PostProjects(IEnumerable<Project> projects)
    {
        context.Projects.AddRange(projects);
        await context.SaveChangesAsync();
        return Ok(projects);
    }
}
