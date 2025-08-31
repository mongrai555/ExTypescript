// คลาสแทนข้อมูลรายวิชา (Course)
class Course {
  subjectName: string; // ชื่อวิชา
  grade: number; // เกรดของวิชา

// สร้างออบเจกต์ Course โดยรับชื่อวิชาและเกรดเข้ามา
  constructor(subjectName: string, grade: number) {
    this.subjectName = subjectName;
    this.grade = grade;
  }
}
// คลาสแทนข้อมูลนักเรียน (Student)
class Student {
  studentID: string; // รหัสนักเรียน
  name: string; // ชื่อของนักเรียน
  courses: Course[]; // รายวิชาที่นักเรียนลงทะเบียน

  // สร้างออบเจกต์ Student โดยรับรหัสนักเรียนและชื่อเข้ามา
  constructor(studentID: string, name: string) {
    this.studentID = studentID;
    this.name = name;
    this.courses = []; // เริ่มต้นด้วยไม่มีวิชา
  }

  // เพิ่มวิชาเข้าไปในรายวิชาของนักเรียน
  addCourse(course: Course): void {
    this.courses.push(course);
  }

  // คำนวณเกรดเฉลี่ย (GPA) ของนักเรียน
  getAverage(): number {
    if (this.courses.length === 0) return 0; // ถ้าไม่มีวิชา ให้คืนค่า 0
    const total = this.courses.reduce((sum, course) => sum + course.grade, 0); // รวมเกรดทั้งหมด
    return total / this.courses.length; // หารด้วยจำนวนวิชาเพื่อหาเกรดเฉลี่ย
  }

  // แสดงข้อมูลนักเรียนทั้งหมด พร้อมรายวิชาและเกรด
  printInfo(): void {
    console.log(`StudentID: ${this.studentID}, Name: ${this.name}`); // แสดงรหัสนักเรียนและชื่อนักเรียน
    this.courses.forEach((course, idx) => { // วนลูปแสดงรายชื่อวิชาทั้งหมดที่นักเรียนลง พร้อมเกรด
      console.log(`  ${idx + 1}. ${course.subjectName} - Grade: ${course.grade}`); // idx + 1 ใช้เพื่อแสดงหมายเลขวิชา (เริ่มจาก 1 แทนที่จะเป็น 0)
    });
    console.log(`  Average Grade: ${this.getAverage().toFixed(2)}\n`); // แสดงค่าเกรดเฉลี่ย โดยปัดเป็นทศนิยม 2 ตำแหน่ง
  }
}

// สร้างข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา
const students: Student[] = [
  new Student("65001", "สมปอง"),
  new Student("65002", "สมหญิง"),
  new Student("65003", "สมชาย")
];

// เพิ่มรายวิชาให้แต่ละคน
students[0].addCourse(new Course("คณิตศาสตร์", 3.5));
students[0].addCourse(new Course("วิทยาศาสตร์", 4.0));
students[0].addCourse(new Course("ภาษาอังกฤษ", 3.0));
students[0].addCourse(new Course("ประวัติศาสตร์", 3.2));

students[1].addCourse(new Course("คณิตศาสตร์", 2.8));
students[1].addCourse(new Course("วิทยาศาสตร์", 3.5));
students[1].addCourse(new Course("ภาษาอังกฤษ", 3.7));
students[1].addCourse(new Course("ศิลปะ", 4.0));

students[2].addCourse(new Course("คณิตศาสตร์", 3.0));
students[2].addCourse(new Course("วิทยาศาสตร์", 2.5));
students[2].addCourse(new Course("ภาษาอังกฤษ", 3.8));
students[2].addCourse(new Course("คอมพิวเตอร์", 4.0));

// แสดงผลข้อมูลนักศึกษาทุกคน พร้อมเกรดเฉลี่ย
console.log("ข้อมูลนักศึกษาทุกคน (ก่อนเพิ่มรายวิชา):");
students.forEach(student => student.printInfo());

// เพิ่มรายวิชาและเกรด คนละ 1 รายวิชา
students[0].addCourse(new Course("สุขศึกษา", 3.8));
students[1].addCourse(new Course("ดนตรี", 3.6));
students[2].addCourse(new Course("พลศึกษา", 3.9));

// แสดงผลข้อมูลนักศึกษาทุกคน พร้อมเกรดเฉลี่ย (หลังเพิ่มรายวิชา)
console.log("ข้อมูลนักศึกษาทุกคน (หลังเพิ่มรายวิชา):");
students.forEach(student => student.printInfo());