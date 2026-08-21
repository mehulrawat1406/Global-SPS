using Vnet.Api.Hubs;
using Microsoft.AspNetCore.SignalR;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddSignalR();
builder.Services.AddCors(options => options.AddPolicy("frontend", policy =>
    policy.WithOrigins("http://localhost:5173").AllowAnyHeader().AllowAnyMethod().AllowCredentials()));

var app = builder.Build();
app.UseSwagger();
app.UseSwaggerUI();
app.UseCors("frontend");
app.UseAuthorization();

var machines = new[]
{
    new MachineDto("machine-001", "Extruder Line 01", "Plant A · Pune", "VBX-24108", "Online"),
    new MachineDto("machine-002", "Press Molding 03", "Plant A · Pune", "VBX-24111", "Online"),
    new MachineDto("machine-003", "CNC Router 02", "Plant B · Nashik", "VBX-23888", "Unstable")
};
var tags = new[]
{
    new TagDto("tag-001", "machine-001", "Melt temperature", "D100", "186.4 °C", "Float", false),
    new TagDto("tag-002", "machine-001", "Setpoint temperature", "D120", "185 °C", "Integer", true),
    new TagDto("tag-003", "machine-001", "Line speed", "D210", "42.8 m/min", "Float", false)
};

app.MapGet("/api/health", () => Results.Ok(new { status = "healthy" }));
app.MapGet("/api/machines", () => Results.Ok(machines));
app.MapGet("/api/tags", () => Results.Ok(tags));
app.MapPost("/api/commands", async (WriteCommandRequest request, Microsoft.AspNetCore.SignalR.IHubContext<LiveDataHub> hub) =>
{
    if (string.IsNullOrWhiteSpace(request.Reason)) return Results.BadRequest(new { message = "A reason is required for every remote command." });
    var command = new CommandDto(Guid.NewGuid(), request.MachineId, request.TagId, request.Value, request.Reason, "Completed", DateTimeOffset.UtcNow);
    await hub.Clients.All.SendAsync("commandCompleted", command);
    return Results.Created($"/api/commands/{command.Id}", command);
});

app.MapHub<LiveDataHub>("/hubs/live-data");
app.MapControllers();
app.Run();

record MachineDto(string Id, string Name, string Location, string VBoxId, string Status);
record TagDto(string Id, string MachineId, string Name, string Address, string Value, string DataType, bool CanWrite);
record WriteCommandRequest(string MachineId, string TagId, string Value, string Reason);
record CommandDto(Guid Id, string MachineId, string TagId, string Value, string Reason, string Status, DateTimeOffset CreatedAt);
