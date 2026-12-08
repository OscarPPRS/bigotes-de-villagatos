using BigotesVillagatos.Backend.Model;
using System.Text.Json;

namespace BigotesVillagatos.Backend.Services
{
	
	public class CatService
	{
		private readonly List<CatProfile> _cats;
		public List<CatProfile> GetAllCats() => _cats;
		public CatService(IWebHostEnvironment env)
		{
			var filePath = Path.Combine(env.ContentRootPath, "Data", "cats.json");
			var json = File.ReadAllText(filePath);
			_cats = JsonSerializer.Deserialize<List<CatProfile>>(json) ?? new();
		}

		public CatProfile? GetCatById(string id)
		{
			return _cats.FirstOrDefault(c => c.Id.Equals(id, StringComparison.OrdinalIgnoreCase));
		}
	}

}
