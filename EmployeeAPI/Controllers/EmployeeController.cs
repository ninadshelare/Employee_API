using EmployeeAPI.Data;
using EmployeeAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EmployeeAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class HrmsController : ControllerBase
    {
        private readonly EmpDbContext _context;

        public HrmsController(EmpDbContext context)
        {
            _context = context;
        }

        
        [HttpGet("all")]
        public async Task<IActionResult> GetAll()
        {
            var employees = await _context.Employee
                .Include(e => e.Department)
                .ToListAsync();

            return Ok(employees);
        }

        
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var emp = await _context.Employee
                .Include(e => e.Department)
                .FirstOrDefaultAsync(e => e.EmployeeId == id);

            if (emp == null)
                return NotFound("Employee not found");

            return Ok(emp);
        }

        
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Employee emp)
        {
            _context.Employee.Add(emp);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = emp.EmployeeId }, emp);
        }
    }
}
