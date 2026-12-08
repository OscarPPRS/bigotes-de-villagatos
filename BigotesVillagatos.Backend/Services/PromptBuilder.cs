using BigotesVillagatos.Backend.Model;
using System.Text;

namespace BigotesVillagatos.Backend.Services
{
	public class PromptBuilder
	{
		private readonly string _template;

		public PromptBuilder()
		{
			var path = Path.Combine(AppContext.BaseDirectory, "Prompts", "base_prompt.txt");
			_template = File.ReadAllText(path, Encoding.UTF8);
		}

		public string BuildSystemPrompt(CatProfile cat)
		{
			return _template
				.Replace("{Name}", cat.Name)
				.Replace("{Personality}", cat.Personality.ToLower())
				.Replace("{Age}", cat.Age.ToString())
				.Replace("{Story}", cat.Story);
		}
	}
}
