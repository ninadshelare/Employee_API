using System.Text.Json.Serialization;

namespace EmployeeAPI.Models
{
    public class Employee
    {
        public int EmployeeId { get; set; }
        public string Name { get; set; }
        public string Job { get; set; }
        public int? ManagerID { get; set; }
        public DateTime? Date { get; set; }
        public decimal? Salary { get; set; }
        public decimal? Commission { get; set; }
        public decimal? DepartmentId { get; set; }

        [JsonIgnore]
        public Department Department { get; set; }
    }
}
