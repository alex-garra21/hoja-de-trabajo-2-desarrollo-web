# Etapa 1: Restore (Aprovecha caché copiando solo el .csproj)
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS restore
WORKDIR /src
COPY *.csproj ./
RUN dotnet restore

# Etapa 2: Build y Publish
FROM restore AS publish
COPY . ./
RUN dotnet publish -c Release -o /app/publish

# Etapa 3: Runtime Final (Limpio y liviano, sin SDK ni fuente)
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "dotnet-app.dll"]