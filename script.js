// Base class
class Person {
    constructor(name, age) {
      this.name = name;
      this.age = age;
    }
  
    displayInfo() {
      return `Name: ${this.name}, Age: ${this.age}`;
    }
  }
  
  // Subclass: Student
  class Student extends Person {
    constructor(name, age, course) {
      super(name, age);
      this.course = course;
    }
  
    // Overriding displayInfo
    displayInfo() {
      return `${super.displayInfo()}, Course: ${this.course}`;
    }
  }
  
  // Subclass: Teacher
  class Teacher extends Person {
    constructor(name, age, department) {
      super(name, age);
      this.department = department;
    }
  
    // Overriding displayInfo
    displayInfo() {
      return `${super.displayInfo()}, Department: ${this.department}`;
    }
  }
  
  // Demo function
  function runDemo() {
    console.clear();
    console.log("=== Inheritance & Method Overriding Demo ===");
  
    const student1 = new Student("Alice", 20, "Computer Science");
    const teacher1 = new Teacher("Mr. Smith", 45, "Mathematics");
  
    console.log("Student Info:", student1.displayInfo());
    console.log("Teacher Info:", teacher1.displayInfo());
  }
  
  // Attach event listener to button
  document.getElementById("runBtn").addEventListener("click", runDemo);
  