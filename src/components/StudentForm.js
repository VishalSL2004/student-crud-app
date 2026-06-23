import { Button, Paper, TextField } from '@mui/material'
import React from 'react'

const StudentForm = () => {
  return (
    <Paper>
        <TextField 
        fullWidth
        label="Student Name"
        name="name"
        margin='normal'
        value={"student"}
        onChange={()=>{}}
        />
        <TextField 
        fullWidth
        label="Course"
        name="course"
        margin='normal'
        value={"course"}
        onChange={()=>{}}
        />
        <Button variant='contained' onClick={()=>{}}>Add</Button>
    </Paper>
  )
}

export default StudentForm