using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Data;
using server.Models;
using server.DTOs;
using server.Services;
using BCrypt.Net;

namespace server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : Controller
{
    private readonly AppDbContext _context;
    private readonly JwtService _jwtService;

    public AuthController(AppDbContext context, JwtService jwtService)
    {
        _context = context;
        _jwtService = jwtService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto dto)
    {
        if (await _context.Users.AnyAsync(u => u.Email == dto.Email))
            return BadRequest(new { message = "Email already registered." });

        var user = new User
        {
            Name = dto.Name,
            Email = dto.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            RoleId = dto.RoleId ?? 1
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        var token = _jwtService.GenerateToken(user, null);

        return Ok(new { message = "User registered", token, userData = new { id = user.Id, name = user.Name, email = user.Email } });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto dto)
    {
        var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == dto.Email);
        if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
            return Unauthorized(new { message = "Invalid credentials" });

        var token = _jwtService.GenerateToken(user, null);

        return Ok(new { message = "Login successful", token, userData = new { id = user.Id, name = user.Name, email = user.Email } });
    }

    [HttpPost("googleLogin")]
    public async Task<IActionResult> GoogleLogin(GoogleLoginDto dto)
    {
        if (await _context.GoogleUsers.AnyAsync(u => u.GoogleId == dto.GoogleId))
        {
            var existingUser = await _context.GoogleUsers
                .FirstOrDefaultAsync(u => u.GoogleId == dto.GoogleId);

            var token1 = _jwtService.GenerateToken(null, existingUser);

            return Json(new{ message = "Email already exists", token1,userData = new{existingUser.Id,existingUser.Name,existingUser.Email,existingUser.PictureUrl}});
        }

        var googleUser = new GoogleUser
        {
            Name = dto.Name,
            Email = dto.Email,
            PictureUrl = dto.PictureUrl,
            GoogleId = dto.GoogleId
        };

        _context.GoogleUsers.Add(googleUser);
        await _context.SaveChangesAsync();

        var token = _jwtService.GenerateToken(null, googleUser);
        return Json(new { message = "Login successfully", token, userData = new { googleUser.Id, googleUser.Name, googleUser.Email, googleUser.PictureUrl } });
        // return Json(new { message = "Signup successfully", userData = new { googleUser.Id, googleUser.Name, googleUser.Email, googleUser.PictureUrl } });
    }
}