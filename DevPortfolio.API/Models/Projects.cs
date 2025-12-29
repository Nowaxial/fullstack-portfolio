namespace DevPortfolio.API.Models;

public class Project
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string TechStack { get; set; } = string.Empty; // t.ex. "React, .NET, SQL"
    public string? GithubUrl { get; set; }
    public string? LiveUrl { get; set; }
    public string? PreviewImage {  get; set; } = null;
}
