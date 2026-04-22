import React, { useEffect, useState } from "react";
import axios from "axios";


export default function StudentList() {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/api/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:5000/api/students/${id}`);
    fetchStudents();
  };

  return (
    <div>
      <h2>Student List</h2>

      <ul>
        {students.map((s) => (
          <li key={s._id}>
            <strong>{s.name}</strong> - {s.age} - {s.course}
            <button onClick={() => deleteStudent(s._id)}> Delete </button>
          </li>
        ))}
      </ul>

    </div>
  );
}