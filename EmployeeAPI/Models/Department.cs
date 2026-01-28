using System.Text.Json.Serialization;

namespace EmployeeAPI.Models
{
    public class Department
    {
        public decimal DepartmentId { get; set; }
        public string Dept_Name { get; set; }
        public string Location { get; set; }

        [JsonIgnore]
        public ICollection<Employee> Employees { get; set; }
    }
}
