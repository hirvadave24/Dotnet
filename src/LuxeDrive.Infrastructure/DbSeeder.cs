using LuxeDrive.Core.Entities;
using LuxeDrive.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace LuxeDrive.Infrastructure
{
    public static class DbSeeder
    {
        public static async Task SeedAsync(AppDbContext context)
        {
            await context.Database.MigrateAsync();

            if (!await context.Users.AnyAsync())
            {
                var adminPasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123");
                var customerPasswordHash = BCrypt.Net.BCrypt.HashPassword("customer123");

                context.Users.AddRange(
                    new User
                    {
                        Username = "admin",
                        PasswordHash = adminPasswordHash,
                        Role = "Admin"
                    },
                    new User
                    {
                        Username = "customer",
                        PasswordHash = customerPasswordHash,
                        Role = "Customer"
                    }
                );
            }

            if (!await context.Vehicles.AnyAsync())
            {
                context.Vehicles.AddRange(
                    // Cars
                    new Vehicle
                    {
                        Name = "Mercedes-Benz C-Class",
                        Category = VehicleCategory.Car,
                        Model = "2024 C300",
                        City = "Mumbai",
                        PickupAddress = "Mumbai Airport Branch, Terminal 2, Chatrapati Shivaji Maharaj Intl Airport",
                        DailyRate = 8500.00m,
                        ImageUrl = "/assets/images/mercedes-c.jpg",
                        IsAvailable = true
                    },
                    new Vehicle
                    {
                        Name = "BMW 3 Series",
                        Category = VehicleCategory.Car,
                        Model = "2024 330i",
                        City = "Ahmedabad",
                        PickupAddress = "Ahmedabad Airport Branch, Sardar Vallabhbhai Patel Intl Airport",
                        DailyRate = 7500.00m,
                        ImageUrl = "/assets/images/bmw-3.jpg",
                        IsAvailable = true
                    },
                    new Vehicle
                    {
                        Name = "Audi A4",
                        Category = VehicleCategory.Car,
                        Model = "2024 Premium",
                        City = "Surat",
                        PickupAddress = "Surat Railway Station Branch, Station Rd, Surat",
                        DailyRate = 7000.00m,
                        ImageUrl = "/assets/images/audi-a4.jpg",
                        IsAvailable = true
                    },
                    new Vehicle
                    {
                        Name = "Tesla Model 3",
                        Category = VehicleCategory.Car,
                        Model = "2024 Long Range",
                        City = "Delhi",
                        PickupAddress = "Delhi Hub, Connaught Place, Block A, New Delhi",
                        DailyRate = 9000.00m,
                        ImageUrl = "/assets/images/tesla-3.jpg",
                        IsAvailable = false
                    },
                    // Bikes
                    new Vehicle
                    {
                        Name = "Harley-Davidson Sportster",
                        Category = VehicleCategory.Bike,
                        Model = "2024 S",
                        City = "Bangalore",
                        PickupAddress = "Bangalore MG Road Branch, 12 MG Road, Bangalore",
                        DailyRate = 3500.00m,
                        ImageUrl = "/assets/images/harley.jpg",
                        IsAvailable = true
                    },
                    new Vehicle
                    {
                        Name = "Ducati Monster",
                        Category = VehicleCategory.Bike,
                        Model = "2024 937",
                        City = "Pune",
                        PickupAddress = "Pune Station Branch, Pune Junction Railway Station, Pune",
                        DailyRate = 4500.00m,
                        ImageUrl = "/assets/images/ducati.jpg",
                        IsAvailable = true
                    },
                    new Vehicle
                    {
                        Name = "Royal Enfield Classic",
                        Category = VehicleCategory.Bike,
                        Model = "2024 350",
                        City = "Jaipur",
                        PickupAddress = "Jaipur City Center, MI Road, Near Raj Mandir Cinema, Jaipur",
                        DailyRate = 1500.00m,
                        ImageUrl = "/assets/images/royal-enfield.jpg",
                        IsAvailable = true
                    },
                    // Luxury
                    new Vehicle
                    {
                        Name = "Rolls-Royce Ghost",
                        Category = VehicleCategory.Luxury,
                        Model = "2024 Extended",
                        City = "Mumbai",
                        PickupAddress = "Mumbai South Branch, Nariman Point, Marine Drive, Mumbai",
                        DailyRate = 35000.00m,
                        ImageUrl = "/assets/images/rolls-royce.jpg",
                        IsAvailable = true
                    },
                    new Vehicle
                    {
                        Name = "Bentley Continental GT",
                        Category = VehicleCategory.Luxury,
                        Model = "2024 Speed",
                        City = "Ahmedabad",
                        PickupAddress = "Ahmedabad Premium Lounge, SG Highway, Near Iskcon Temple",
                        DailyRate = 30000.00m,
                        ImageUrl = "/assets/images/bentley.jpg",
                        IsAvailable = true
                    },
                    new Vehicle
                    {
                        Name = "Lamborghini Huracán",
                        Category = VehicleCategory.Luxury,
                        Model = "2024 EVO",
                        City = "Delhi",
                        PickupAddress = "Delhi Luxury Garage, The Imperial Hotel, Janpath, New Delhi",
                        DailyRate = 45000.00m,
                        ImageUrl = "/assets/images/lamborghini.jpg",
                        IsAvailable = true
                    }
                );
            }

            await context.SaveChangesAsync();
        }
    }
}
