using EmployeeAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeAPI.Data
{
    public class EmpDbContext : DbContext
    {
        public EmpDbContext(DbContextOptions<EmpDbContext> options) : base(options) { }

        public DbSet<Employee> Employee { get; set; }
        public DbSet<Department> Department { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {

            modelBuilder.Entity<Employee>(entity =>
            {
                entity.ToTable("emp");

                entity.HasKey(e => e.EmployeeId);

                entity.Property(e => e.EmployeeId)
                      .HasColumnName("empno");

                entity.Property(e => e.Name)
                      .HasColumnName("ename")
                      .HasMaxLength(10);

                entity.Property(e => e.Job)
                      .HasColumnName("job")
                      .HasMaxLength(9);

                entity.Property(e => e.ManagerID)
                      .HasColumnName("mgr");

                entity.Property(e => e.Date)
                      .HasColumnName("hiredate");

                entity.Property(e => e.Salary)
                      .HasColumnName("sal");

                entity.Property(e => e.Commission)
                      .HasColumnName("comm");

                entity.Property(e => e.DepartmentId)
                      .HasColumnName("deptno");

                entity.HasOne(e => e.Department)
                      .WithMany(d => d.Employees)
                      .HasForeignKey(e => e.DepartmentId);
            });

            modelBuilder.Entity<Department>(entity =>
            {
                entity.ToTable("dept");

                entity.HasKey(d => d.DepartmentId);

                entity.Property(d => d.DepartmentId)
                      .HasColumnName("deptno");

                entity.Property(d => d.Dept_Name)
                      .HasColumnName("dname")
                      .HasMaxLength(14);

                entity.Property(d => d.Location)
                      .HasColumnName("loc")
                      .HasMaxLength(13);
            });
        }
    }
}
