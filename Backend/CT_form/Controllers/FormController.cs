using Backend.CT_form.Models;
using Microsoft.AspNetCore.Mvc;
using Backend.CT_form.Data;
// This code is part of the Backend.CT_form project, specifically the FormController class.
// The FormController class is responsible for handling HTTP requests related to forms.
namespace Backend.CT_form.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PostFormController : ControllerBase
    {
        private readonly PostFormDbContext _context;
        public PostFormController(PostFormDbContext context)
        {
            _context = context;
        }
        [HttpPost("submit")]
        [ProducesResponseType<string>(StatusCodes.Status200OK)]

        public async Task<IActionResult> SubmitForm([FromBody] PostForm form)
        {
           

            // Save the form to the database
            _context.forms.Add(form);
            await _context.SaveChangesAsync();

             if (form == null || !ModelState.IsValid)
            {
                return BadRequest("Invalid form data.");
            }

            // Set CreatedAt and UpdatedAt timestamps
            form.CreatedAt = DateTime.UtcNow;
            form.UpdatedAt = DateTime.UtcNow;

            //debugging
            Console.WriteLine(form.FirstName);
            Console.WriteLine(form.LastName);
            Console.WriteLine(form.Email);
            Console.WriteLine(form.Post);

            return Ok(new { message = "Form submitted successfully!" });
        }

        
    }
        

}