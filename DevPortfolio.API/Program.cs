using Microsoft.EntityFrameworkCore;
using DevPortfolio.API.Data;
var builder = WebApplication.CreateBuilder(args);
// 1. Registrera DbContext för SQL Server
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
// 2. Konfigurera CORS (så din frontend kan hämta data)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAstro", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "http://localhost:4321")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
builder.Services.AddControllers();
builder.Services.AddOpenApi();
builder.Services.AddSwaggerGen();
var app = builder.Build();
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.UseHttpsRedirection();
// 3. Aktivera CORS (Måste ligga före UseAuthorization)
app.UseCors("AllowAstro");
app.UseAuthorization();
app.MapControllers();
app.Run();