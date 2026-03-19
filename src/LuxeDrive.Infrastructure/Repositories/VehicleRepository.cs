using LuxeDrive.Core.Entities;
using LuxeDrive.Core.Interfaces;
using LuxeDrive.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace LuxeDrive.Infrastructure.Repositories
{
    public class VehicleRepository : IVehicleRepository
    {
        private readonly AppDbContext _context;

        public VehicleRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Vehicle>> GetAllAsync()
        {
            return await _context.Vehicles
                .OrderBy(v => v.Name)
                .ToListAsync();
        }

        public async Task<IEnumerable<Vehicle>> GetByFilterAsync(VehicleCategory? category, bool? isAvailable, string? name = null, string? city = null)
        {
            // Using LINQ for filtering by Category, Availability, Name, and City
            var query = _context.Vehicles.AsQueryable();

            if (category.HasValue)
            {
                query = query.Where(v => v.Category == category.Value);
            }

            if (isAvailable.HasValue)
            {
                query = query.Where(v => v.IsAvailable == isAvailable.Value);
            }

            if (!string.IsNullOrEmpty(name))
            {
                query = query.Where(v => v.Name.ToLower().Contains(name.ToLower()));
            }

            if (!string.IsNullOrEmpty(city))
            {
                query = query.Where(v => v.City == city);
            }

            return await query.OrderBy(v => v.Name).ToListAsync();
        }

        public async Task<Vehicle?> GetByIdAsync(int id)
        {
            return await _context.Vehicles.FindAsync(id);
        }

        public async Task<Vehicle> AddAsync(Vehicle vehicle)
        {
            _context.Vehicles.Add(vehicle);
            await _context.SaveChangesAsync();
            return vehicle;
        }

        public async Task<Vehicle> UpdateAsync(Vehicle vehicle)
        {
            _context.Entry(vehicle).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return vehicle;
        }

        public async Task DeleteAsync(int id)
        {
            var vehicle = await _context.Vehicles.FindAsync(id);
            if (vehicle != null)
            {
                _context.Vehicles.Remove(vehicle);
                await _context.SaveChangesAsync();
            }
        }
    }
}
