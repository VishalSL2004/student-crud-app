import logo from './logo.svg';
import './App.css';
import { Container, Typography } from '@mui/material';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import { deleteStudent, getStudents, updateStudent } from './services/studentService';
import { useEffect, useState } from 'react';

function App() {

  const[students, setStudents] = useState([]);

  useEffect(()=>{
    fetchStudents();
  },[])

  const fetchStudents = async() =>{
    const response = await getStudents();
    setStudents(response.data);
  }

  

  const deleteStudentData = async(id) =>{
    await deleteStudent(id);
    fetchStudents();
  }

  const editStudentData = async(student) => {
    await updateStudent(student.id, student);
    fetchStudents();
  }


  return (
    <Container maxWidth="md">
      <Typography variant='h4' sx={{mt:3, mb:3}}>Student CRUD Application</Typography>
      <StudentForm />
      <StudentList 
      students={students} 
      deleteStudentData={deleteStudentData} 
      editStudentData={editStudentData}/>

    </Container>
  );
}

export default App;
