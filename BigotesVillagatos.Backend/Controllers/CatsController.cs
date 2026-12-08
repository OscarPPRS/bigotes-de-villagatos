using Microsoft.AspNetCore.Mvc;
using BigotesVillagatos.Backend.Services;

namespace BigotesVillagatos.Backend.Controllers
{
	[ApiController]
	[Route("api/[controller]")]
	public class CatsController : ControllerBase
	{
		private readonly CatService _catService;

		public CatsController(CatService catService)
		{
			_catService = catService;
		}

		[HttpGet]
		public IActionResult GetAllCats()
		{
			return Ok(_catService.GetAllCats());
		}
	}
}
