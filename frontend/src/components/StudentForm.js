import React,{useState} from "react";
import axios from "axios";

export default function StudentForm(){
const [form,setForm]=useState({name:"",age:"",course:""});

const submit=async(e)=>{
e.preventDefault();
await axios.post("http://localhost:5000/api/students",form);
window.location.reload();
};

return(
<form onSubmit={submit}>
<input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
<input placeholder="Age" onChange={e=>setForm({...form,age:e.target.value})}/>
<input placeholder="Course" onChange={e=>setForm({...form,course:e.target.value})}/>
<button>Add</button>
</form>
);}