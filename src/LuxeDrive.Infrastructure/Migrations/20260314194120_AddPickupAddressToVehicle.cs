using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LuxeDrive.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddPickupAddressToVehicle : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "PickupAddress",
                table: "Vehicles",
                type: "TEXT",
                maxLength: 250,
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PickupAddress",
                table: "Vehicles");
        }
    }
}
