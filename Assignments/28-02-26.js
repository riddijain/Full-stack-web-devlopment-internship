// Student Manager Program

let students = [
  {
    name: "Riya",
    marks: [85, 90, 78]
  },
  {
    name: "Aman",
    marks: [70, 88, 92]
  },
  {
    name: "Kiran",
    marks: [95, 80, 85]
  }
];

// Loop through students
students.forEach(student => {

  let total = 0;

  // Calculate total marks
  student.marks.forEach(mark => {
    total += mark;
  });

  // Calculate average
  let average = total / student.marks.length;

  console.log("Name:", student.name);
  console.log("Average:", average);
  console.log("----------------");
});