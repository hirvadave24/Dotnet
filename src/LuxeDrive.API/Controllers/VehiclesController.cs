using LuxeDrive.Core.DTOs;
using LuxeDrive.Core.Entities;
using LuxeDrive.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LuxeDrive.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class VehiclesController : ControllerBase
    {
        private readonly IVehicleRepository _vehicleRepo;

        // Dependency Injection
        public VehiclesController(IVehicleRepository vehicleRepo)
        {
            _vehicleRepo = vehicleRepo;
        }

        // GET: api/vehicles?category=Car&available=true&name=BMW&city=Mumbai
        [HttpGet]
        public async Task<ActionResult<IEnumerable<VehicleDto>>> GetAll(
            [FromQuery] string? category = null,
            [FromQuery] bool? available = null,
            [FromQuery] string? name = null,
            [FromQuery] string? city = null)
        {
            VehicleCategory? catEnum = null;
            if (!string.IsNullOrEmpty(category) && Enum.TryParse<VehicleCategory>(category, true, out var parsed))
            {
                catEnum = parsed;
            }

            var vehicles = await _vehicleRepo.GetByFilterAsync(catEnum, available, name, city);

            var dtos = vehicles.Select(v => new VehicleDto
            {
                Id = v.Id,
                Name = v.Name,
                Category = v.Category.ToString(),
                Model = v.Model,
                City = v.City,
                PickupAddress = v.PickupAddress,
                DailyRate = v.DailyRate,
                ImageUrl = v.ImageUrl,
                IsAvailable = v.IsAvailable
            });

            return Ok(dtos);
        }

        // GET: api/vehicles/5
        [HttpGet("{id}")]
        public async Task<ActionResult<VehicleDto>> GetById(int id)
        {
            var vehicle = await _vehicleRepo.GetByIdAsync(id);
            if (vehicle == null) return NotFound();

            return Ok(new VehicleDto
            {
                Id = vehicle.Id,
                Name = vehicle.Name,
                Category = vehicle.Category.ToString(),
                Model = vehicle.Model,
                City = vehicle.City,
                PickupAddress = vehicle.PickupAddress,
                DailyRate = vehicle.DailyRate,
                ImageUrl = vehicle.ImageUrl,
                IsAvailable = vehicle.IsAvailable
            });
        }

        // POST: api/vehicles (Admin only)
        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<VehicleDto>> Create([FromBody] CreateVehicleDto dto)
        {
            if (!Enum.TryParse<VehicleCategory>(dto.Category, true, out var category))
            {
                return BadRequest("Invalid category. Use Car, Bike, or Luxury.");
            }

            var vehicle = new Vehicle
            {
                Name = dto.Name,
                Category = category,
                Model = dto.Model,
                City = dto.City,
                PickupAddress = dto.PickupAddress,
                DailyRate = dto.DailyRate,
                ImageUrl = dto.ImageUrl,
                IsAvailable = dto.IsAvailable
            };

            var created = await _vehicleRepo.AddAsync(vehicle);

            return CreatedAtAction(nameof(GetById), new { id = created.Id }, new VehicleDto
            {
                Id = created.Id,
                Name = created.Name,
                Category = created.Category.ToString(),
                Model = created.Model,
                City = created.City,
                PickupAddress = created.PickupAddress,
                DailyRate = created.DailyRate,
                ImageUrl = created.ImageUrl,
                IsAvailable = created.IsAvailable
            });
        }

        // PUT: api/vehicles/5 (Admin only)
        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<VehicleDto>> Update(int id, [FromBody] CreateVehicleDto dto)
        {
            var existing = await _vehicleRepo.GetByIdAsync(id);
            if (existing == null) return NotFound();

            if (!Enum.TryParse<VehicleCategory>(dto.Category, true, out var category))
            {
                return BadRequest("Invalid category.");
            }

            existing.Name = dto.Name;
            existing.Category = category;
            existing.Model = dto.Model;
            existing.City = dto.City;
            existing.PickupAddress = dto.PickupAddress;
            existing.DailyRate = dto.DailyRate;
            existing.ImageUrl = dto.ImageUrl;
            existing.IsAvailable = dto.IsAvailable;

            var updated = await _vehicleRepo.UpdateAsync(existing);

            return Ok(new VehicleDto
            {
                Id = updated.Id,
                Name = updated.Name,
                Category = updated.Category.ToString(),
                Model = updated.Model,
                City = updated.City,
                PickupAddress = updated.PickupAddress,
                DailyRate = updated.DailyRate,
                ImageUrl = updated.ImageUrl,
                IsAvailable = updated.IsAvailable
            });
        }

        // DELETE: api/vehicles/5 (Admin only)
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var existing = await _vehicleRepo.GetByIdAsync(id);
            if (existing == null) return NotFound();

            await _vehicleRepo.DeleteAsync(id);
            return NoContent();
        }
    }
}
