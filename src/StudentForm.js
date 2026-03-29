import React, { useState } from "react";

function StudentForm() {
  const [student, setStudent] = useState({
    name: "",
    regNo: "",
    course: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      <h2>Student Details Form</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        onChange={handleChange}
      />

      <input
        type="text"
        name="regNo"
        placeholder="Enter Register Number"
        onChange={handleChange}
      />

      <input
        type="text"
        name="course"
        placeholder="Enter Course"
        onChange={handleChange}
      />

      <h3>Entered Details:</h3>
      <p>Name: {student.name}</p>
      <p>Reg No: {student.regNo}</p>
      <p>Course: {student.course}</p>
    </div>
  );
}

export default StudentForm;