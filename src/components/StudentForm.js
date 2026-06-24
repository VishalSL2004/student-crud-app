import { Button, Paper, TextField } from '@mui/material'
import React, { useState } from 'react'

const StudentForm = ({
  addStudentsData,
  editingStudent,
  updateStudentData
}) => {
  const [student, setStudent] = useState({
    name: editingStudent?.name || "",
    course: editingStudent?.course || ""
  })

  const handleChange = (e) =>{
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
    console.log(student);
  }

  const handleSubmit = () =>{
    if(!student.name || !student.course){
      alert("Please fill all the fields");
      return;
    }
    if(editingStudent){
      updateStudentData({
        ...student,
        id: editingStudent.id
      })
    }
    else{
      addStudentsData(student);
    }
    setStudent({
      name: "",
      course: ""
    })
  }




  return (
    <Paper>
        <TextField 
        fullWidth
        label="Student Name"
        name="name"
        margin='normal'
        value={student.name}
        onChange={handleChange}
        />
        <TextField 
        fullWidth
        label="Course"
        name="course"
        margin='normal'
        value={student.course}
        onChange={handleChange}
        />
        <Button variant='contained' onClick={handleSubmit}>{editingStudent ? "Update" : "Add"}</Button>
    </Paper>
  )
}

export default StudentForm