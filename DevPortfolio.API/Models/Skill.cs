namespace DevPortfolio.API.Models;

public class Skill
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty; // e.g., "Frontend", "Backend", "Tools"
    public int Proficiency { get; set; } // e.g., 1-100
}
