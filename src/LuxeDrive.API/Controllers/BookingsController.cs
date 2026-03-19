using LuxeDrive.Core.DTOs;
using LuxeDrive.Core.Entities;
using LuxeDrive.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LuxeDrive.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BookingsController : ControllerBase
    {
        private readonly IBookingRepository _bookingRepo;
        private readonly IVehicleRepository _vehicleRepo;

        public BookingsController(IBookingRepository bookingRepo, IVehicleRepository vehicleRepo)
        {
            _bookingRepo = bookingRepo;
            _vehicleRepo = vehicleRepo;
        }

        // GET: api/bookings
        [HttpGet]
        [Authorize]
        public async Task<ActionResult<IEnumerable<BookingDto>>> GetAll()
        {
            var bookings = await _bookingRepo.GetAllAsync();

            // Role-based filtering: Customers only see their own bookings
            if (!User.IsInRole("Admin"))
            {
                var username = User.Identity?.Name;
                bookings = bookings.Where(b => b.CustomerName == username);
            }

            var dtos = bookings.Select(b => new BookingDto
            {
                Id = b.Id,
                VehicleId = b.VehicleId,
                VehicleName = b.Vehicle?.Name ?? "Unknown",
                CustomerName = b.CustomerName,
                StartDate = b.StartDate,
                EndDate = b.EndDate,
                TotalPrice = b.TotalPrice,
                Status = b.Status.ToString()
            });

            return Ok(dtos);
        }

        // GET: api/bookings/5
        [HttpGet("{id}")]
        [Authorize]
        public async Task<ActionResult<BookingDto>> GetById(int id)
        {
            var booking = await _bookingRepo.GetByIdAsync(id);
            if (booking == null) return NotFound();

            return Ok(new BookingDto
            {
                Id = booking.Id,
                VehicleId = booking.VehicleId,
                VehicleName = booking.Vehicle?.Name ?? "Unknown",
                CustomerName = booking.CustomerName,
                StartDate = booking.StartDate,
                EndDate = booking.EndDate,
                TotalPrice = booking.TotalPrice,
                Status = booking.Status.ToString()
            });
        }

        // POST: api/bookings
        [HttpPost]
        [Authorize]
        public async Task<ActionResult<BookingDto>> Create([FromBody] CreateBookingDto dto)
        {
            // Fetch the vehicle to get DailyRate
            var vehicle = await _vehicleRepo.GetByIdAsync(dto.VehicleId);
            if (vehicle == null) return BadRequest("Vehicle not found.");

            if (!vehicle.IsAvailable) return BadRequest("Vehicle is not available.");

            if (dto.EndDate <= dto.StartDate)
                return BadRequest("End date must be after start date.");

            // Calculate TotalPrice = number of days * DailyRate
            int days = (dto.EndDate - dto.StartDate).Days;
            if (days < 1) days = 1;
            decimal totalPrice = days * vehicle.DailyRate;

            // Use the logged-in user's username as CustomerName
            var customerName = dto.CustomerName;
            if (string.IsNullOrWhiteSpace(customerName) && User.Identity?.IsAuthenticated == true)
            {
                customerName = User.Identity.Name ?? "Anonymous";
            }
            else if (string.IsNullOrWhiteSpace(customerName))
            {
                customerName = "Guest";
            }

            var booking = new Booking
            {
                VehicleId = dto.VehicleId,
                CustomerName = customerName,
                StartDate = dto.StartDate,
                EndDate = dto.EndDate,
                TotalPrice = totalPrice,
                Status = BookingStatus.Pending
            };

            var created = await _bookingRepo.AddAsync(booking);

            // Mark vehicle as unavailable
            // vehicle.IsAvailable = false;
            // await _vehicleRepo.UpdateAsync(vehicle);

            return CreatedAtAction(nameof(GetById), new { id = created.Id }, new BookingDto
            {
                Id = created.Id,
                VehicleId = created.VehicleId,
                VehicleName = vehicle.Name,
                CustomerName = created.CustomerName,
                StartDate = created.StartDate,
                EndDate = created.EndDate,
                TotalPrice = created.TotalPrice,
                Status = created.Status.ToString()
            });
        }

        // PATCH: api/bookings/5/status (Admin only — Approve or Decline)
        [HttpPatch("{id}/status")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<BookingDto>> UpdateStatus(int id, [FromBody] UpdateBookingStatusDto dto)
        {
            var booking = await _bookingRepo.GetByIdAsync(id);
            if (booking == null) return NotFound();

            if (!Enum.TryParse<BookingStatus>(dto.Status, true, out var newStatus))
            {
                return BadRequest("Invalid status. Use: Pending, Approved, Declined, or Cancelled.");
            }

            booking.Status = newStatus;

            // If declined or cancelled, make vehicle available again
            if (newStatus == BookingStatus.Declined || newStatus == BookingStatus.Cancelled)
            {
                var vehicle = await _vehicleRepo.GetByIdAsync(booking.VehicleId);
                if (vehicle != null)
                {
                    vehicle.IsAvailable = true;
                    await _vehicleRepo.UpdateAsync(vehicle);
                }
            }

            await _bookingRepo.UpdateAsync(booking);

            return Ok(new BookingDto
            {
                Id = booking.Id,
                VehicleId = booking.VehicleId,
                VehicleName = booking.Vehicle?.Name ?? "Unknown",
                CustomerName = booking.CustomerName,
                StartDate = booking.StartDate,
                EndDate = booking.EndDate,
                TotalPrice = booking.TotalPrice,
                Status = booking.Status.ToString()
            });
        }

        // DELETE: api/bookings/5 (Admin only)
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var booking = await _bookingRepo.GetByIdAsync(id);
            if (booking == null) return NotFound();

            // Mark vehicle as available again
            var vehicle = await _vehicleRepo.GetByIdAsync(booking.VehicleId);
            if (vehicle != null)
            {
                vehicle.IsAvailable = true;
                await _vehicleRepo.UpdateAsync(vehicle);
            }

            await _bookingRepo.DeleteAsync(id);
            return NoContent();
        }
    }
}
