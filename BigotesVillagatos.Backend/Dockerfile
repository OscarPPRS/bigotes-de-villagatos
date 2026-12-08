# Etapa base (entorno de ejecución)
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80

# Etapa build (compilación)
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["BigotesVillagatos.Backend/BigotesVillagatos.Backend.csproj", "BigotesVillagatos.Backend/"]
RUN dotnet restore "BigotesVillagatos.Backend/BigotesVillagatos.Backend.csproj"
COPY . .
WORKDIR "/src/BigotesVillagatos.Backend"
RUN dotnet publish -c Release -o /app/publish

# Etapa final
FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "BigotesVillagatos.Backend.dll"]
