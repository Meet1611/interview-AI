using Microsoft.EntityFrameworkCore;
using server.Data;
using server.Services;
using Westwind.AspNetCore.LiveReload;
using Serilog;
using Serilog.Events;
// using Westwind.AspNetCore.LiveReload;
// using Serilog;
// using Serilog.Events;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddLiveReload();
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Add services to the container.
builder.Services.AddControllersWithViews();

// jwt service
builder.Services.AddScoped<JwtService>(provider =>
{
    var config = provider.GetRequiredService<IConfiguration>();
    return new JwtService(config);
});

// cors 
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAllOrigins",
        builder => builder.AllowAnyOrigin()
                          .AllowAnyMethod()
                          .AllowAnyHeader());
});


Log.Logger = new LoggerConfiguration()
    .WriteTo.Console()
    .Enrich.FromLogContext()
    .CreateLogger();

builder.Host.UseSerilog();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.MapGet("/test-db", async (AppDbContext db) =>
{
    var canConnect = await db.Database.CanConnectAsync();
    return canConnect ? Results.Ok("✅ DB connected") : Results.Problem("❌ DB not connected");
});

app.MapGet("/", () => "Welcome to the Interview AI! 🤖 ☠ 🔥");

app.UseHttpsRedirection();
// app.UseRouting();
app.UseLiveReload();
app.UseSerilogRequestLogging(); // Logs HTTP info like morgan
app.UseCors("AllowAllOrigins");
app.UseAuthorization();
app.UseRouting();
app.MapStaticAssets();

// app.MapControllerRoute(
//     name: "default",
//     pattern: "{controller=Home}/{action=Index}/{id?}")
//     .WithStaticAssets();
app.MapControllers();

app.Run();
