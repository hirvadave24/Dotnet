using System.ComponentModel.DataAnnotations;

namespace LuxeDrive.Core.Entities
{
    public enum VehicleCategory
    {
        Car,
        Bike,
        Luxury
    }

    public class Vehicle
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required]
        public VehicleCategory Category { get; set; }

        [Required]
        [MaxLength(100)]
        public string Model { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string City { get; set; } = string.Empty;

        [MaxLength(250)]
        public string PickupAddress { get; set; } = string.Empty;

        [Required]
        public decimal DailyRate { get; set; }

        [MaxLength(500)]
        public string ImageUrl { get; set; } = string.Empty;

        public bool IsAvailable { get; set; } = true;

        // Navigation property
        public ICollection<Booking> Bookings { get; set; } = new List<Booking>();
    }
}
