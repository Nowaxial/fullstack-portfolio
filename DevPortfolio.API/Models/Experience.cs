namespace DevPortfolio.API.Models;

public class Experience
{
    public int Id { get; set; }
    public string Company { get; set; } = string.Empty;
    public string Position { get; set; } = string.Empty;
    public string Duration { get; set; } = string.Empty; // e.g., "2023 - Present"
    public string Description { get; set; } = string.Empty;
    public string? TechStack { get; set; }
    public string? Location { get; set; }
}
