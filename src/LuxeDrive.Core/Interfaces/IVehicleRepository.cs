using LuxeDrive.Core.Entities;

namespace LuxeDrive.Core.Interfaces
{
    public interface IVehicleRepository
    {
        Task<IEnumerable<Vehicle>> GetAllAsync();
        Task<IEnumerable<Vehicle>> GetByFilterAsync(VehicleCategory? category, bool? isAvailable, string? name = null, string? city = null);
        Task<Vehicle?> GetByIdAsync(int id);
        Task<Vehicle> AddAsync(Vehicle vehicle);
        Task<Vehicle> UpdateAsync(Vehicle vehicle);
        Task DeleteAsync(int id);
    }
}
