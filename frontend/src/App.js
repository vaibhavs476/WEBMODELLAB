import React from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

export default function App(){
return (
<div>
<h1>Student Management</h1>
<StudentForm/>
<StudentList/>
</div>
);}