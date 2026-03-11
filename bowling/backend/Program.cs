using System.Data;
using Microsoft.Data.Sqlite;
using backend.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddEndpointsApiExplorer();

var app = builder.Build();

app.UseCors("AllowFrontend");

app.MapGet("/api/bowlers", (IConfiguration config) =>
{
    var connectionString = config.GetConnectionString("BowlingLeague");
    var bowlers = new List<BowlerDto>();

    using var connection = new SqliteConnection(connectionString);
    connection.Open();

    using var command = connection.CreateCommand();
    command.CommandText = @"
        SELECT b.BowlerFirstName,
               b.BowlerMiddleInit,
               b.BowlerLastName,
               t.TeamName,
               b.BowlerAddress,
               b.BowlerCity,
               b.BowlerState,
               b.BowlerZip,
               b.BowlerPhoneNumber
        FROM Bowlers b
        INNER JOIN Teams t ON b.TeamID = t.TeamID
        WHERE t.TeamName IN ('Marlins', 'Sharks')
        ORDER BY b.BowlerLastName, b.BowlerFirstName;";

    using var reader = command.ExecuteReader();
    while (reader.Read())
    {
        var bowler = new BowlerDto
        {
            FirstName = reader.GetString(0),
            MiddleInitial = reader.IsDBNull(1) ? null : reader.GetString(1),
            LastName = reader.GetString(2),
            TeamName = reader.GetString(3),
            Address = reader.GetString(4),
            City = reader.GetString(5),
            State = reader.GetString(6),
            Zip = reader.GetString(7),
            PhoneNumber = reader.GetString(8)
        };

        bowlers.Add(bowler);
    }

    return Results.Ok(bowlers);
});

app.Run();
