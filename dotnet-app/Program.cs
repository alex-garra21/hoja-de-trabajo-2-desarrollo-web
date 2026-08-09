using Microsoft.EntityFrameworkCore;
using dotnet_app.Data;

var builder = WebApplication.CreateBuilder(args);

// Registrar servicios de controladores y vistas
builder.Services.AddControllersWithViews();

// Leer la cadena de conexión inyectada desde las variables de entorno de Docker
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(connectionString));

var app = builder.Build();

// Crear la base de datos y tablas automáticamente al iniciar el contenedor
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

app.UseStaticFiles();
app.UseRouting();

// Configurar la ruta por defecto hacia ProductosController
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Productos}/{action=Index}/{id?}");

app.Run();