using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;

namespace DevPortfolio.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IConfiguration _configuration;
    private static readonly Dictionary<string, RefreshTokenData> _refreshTokens = new();

    public AuthController(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest request)
    {
        if (request.Username == "admin" && request.Password == "admin123")
        {
            var accessToken = GenerateAccessToken();
            var refreshToken = GenerateRefreshToken();
            
            _refreshTokens[refreshToken] = new RefreshTokenData
            {
                Username = "admin",
                ExpiryDate = DateTime.UtcNow.AddDays(7)
            };

            return Ok(new { 
                accessToken, 
                refreshToken,
                expiresIn = 3600 // 1 hour
            });
        }

        return Unauthorized(new { message = "Invalid credentials" });
    }

    [HttpPost("refresh")]
    public IActionResult Refresh([FromBody] RefreshRequest request)
    {
        if (!_refreshTokens.TryGetValue(request.RefreshToken, out var tokenData) || 
            tokenData.ExpiryDate < DateTime.UtcNow)
        {
            return Unauthorized(new { message = "Invalid or expired refresh token" });
        }

        var newAccessToken = GenerateAccessToken();
        var newRefreshToken = GenerateRefreshToken();
        
        // Remove old refresh token
        _refreshTokens.Remove(request.RefreshToken);
        
        // Add new refresh token
        _refreshTokens[newRefreshToken] = new RefreshTokenData
        {
            Username = tokenData.Username,
            ExpiryDate = DateTime.UtcNow.AddDays(7)
        };

        return Ok(new { 
            accessToken = newAccessToken, 
            refreshToken = newRefreshToken,
            expiresIn = 3600
        });
    }

    [HttpPost("logout")]
    public IActionResult Logout([FromBody] LogoutRequest request)
    {
        _refreshTokens.Remove(request.RefreshToken);
        return Ok(new { message = "Logged out successfully" });
    }

    private string GenerateAccessToken()
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"] ?? "your-super-secret-key-that-is-at-least-32-characters-long"));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.Name, "admin"),
            new Claim(ClaimTypes.Role, "Admin")
        };

        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"] ?? "DevPortfolio",
            audience: _configuration["Jwt:Audience"] ?? "DevPortfolio",
            claims: claims,
            expires: DateTime.Now.AddHours(1),
            signingCredentials: creds);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    private string GenerateRefreshToken()
    {
        var randomNumber = new byte[64];
        using var rng = RandomNumberGenerator.Create();
        rng.GetBytes(randomNumber);
        return Convert.ToBase64String(randomNumber);
    }
}

public class LoginRequest
{
    public string Username { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}

public class RefreshRequest
{
    public string RefreshToken { get; set; } = string.Empty;
}

public class LogoutRequest
{
    public string RefreshToken { get; set; } = string.Empty;
}

public class RefreshTokenData
{
    public string Username { get; set; } = string.Empty;
    public DateTime ExpiryDate { get; set; }
}