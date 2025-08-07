using Backend.CT_form.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.CT_form.Data
{
    // This class represents the database context for the PostForm entity.
    // It inherits from DbContext and is used to interact with the database.
    public class PostFormDbContext : DbContext
    {
       
        public DbSet<PostForm> forms { get; set; }
        public PostFormDbContext(DbContextOptions<PostFormDbContext> options)
        : base(options){ }



    }
}