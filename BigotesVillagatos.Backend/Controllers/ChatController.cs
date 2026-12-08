using Microsoft.AspNetCore.Mvc;
using BigotesVillagatos.Backend.Model;
using BigotesVillagatos.Backend.Services;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

[ApiController]
[Route("api/[controller]")]
public class ChatController : ControllerBase
{
	private readonly CatService _catService;
	private readonly HttpClient _http;
	private readonly PromptBuilder _promptBuilder;

	public ChatController(CatService catService, IHttpClientFactory httpClientFactory, PromptBuilder promptBuilder)
	{
		_catService = catService;
		_http = httpClientFactory.CreateClient();
		_promptBuilder = promptBuilder;
	}


	[HttpPost]
	public async Task<IActionResult> Chat([FromBody] ChatRequest request)
	{
		var cat = _catService.GetCatById(request.CatId);
		if (cat == null) return NotFound("Gato no encontrado.");

		var systemPrompt = _promptBuilder.BuildSystemPrompt(cat);
		var userMessage = request.UserMessage;

		var response = await CallOpenAI(systemPrompt, userMessage);

		return Ok(new { message = response });
	}

	private async Task<string> CallOpenAI(string systemPrompt, string userMessage)
	{
		var apiKey = Environment.GetEnvironmentVariable("OPENAI_API_KEY");
		var url = "https://api.openai.com/v1/chat/completions";

		_http.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", apiKey);

		var body = new
		{
			model = "gpt-3.5-turbo",
			messages = new[]
			{
				new { role = "system", content = systemPrompt },
				new { role = "user", content = userMessage }
			}
		};

		var content = new StringContent(JsonSerializer.Serialize(body), Encoding.UTF8, "application/json");

		var res = await _http.PostAsync(url, content);
		var resText = await res.Content.ReadAsStringAsync();

		using var doc = JsonDocument.Parse(resText);
		return doc.RootElement
				  .GetProperty("choices")[0]
				  .GetProperty("message")
				  .GetProperty("content")
				  .GetString() ?? "Error en la respuesta";
	}
}
