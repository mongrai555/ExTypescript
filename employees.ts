// ประกาศ Interface Employee
interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
}

// สร้างอาเรย์ employees พร้อมข้อมูลพนักงานอย่างน้อย 3 คน
const employees: Employee[] = [
  { id: 1, name: "สมชาย", position: "โปรแกรมเมอร์", salary: 35000 },
  { id: 2, name: "สมหญิง", position: "นักออกแบบ", salary: 32000 },
  { id: 3, name: "อนันต์", position: "ผู้จัดการ", salary: 45000 }
];

// ฟังก์ชันค้นหาพนักงานตามชื่อ
function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(emp => emp.name === name);
}

// แสดงผลข้อมูลพนักงานทั้งหมด
console.log("ข้อมูลพนักงานทั้งหมด:");
employees.forEach(emp => {
  console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`);
});

// ตัวอย่างการค้นหาพนักงาน
const searchName = "สมชาย";
const foundEmployee = findEmployeeByName(searchName);

console.log("\nผลการค้นหาพนักงาน:");
if (foundEmployee) {
  console.log(`ID: ${foundEmployee.id}, Name: ${foundEmployee.name}, Position: ${foundEmployee.position}, Salary: ${foundEmployee.salary}`);
} else {
  console.log(`ไม่พบพนักงานชื่อ ${searchName}`);
}