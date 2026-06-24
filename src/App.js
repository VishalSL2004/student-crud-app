import logo from './logo.svg';
import './App.css';
import { Container, Typography } from '@mui/material';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import { addStudent, deleteStudent, getStudents, updateStudent } from './services/studentService';
import { useEffect, useState } from 'react';

function App() {

  const[students, setStudents] = useState([]);
  const[editingStudent, setEditingStudent] = useState(null);

  useEffect(()=>{
    fetchStudents();
  },[])

  const fetchStudents = async() =>{
    try{
      const response = await getStudents();
    setStudents(response?.data);
    }catch(err){
      console.log(err);
    }
  }

  const addStudentsData = async(student)=>{
    await addStudent(student);
    fetchStudents();
  }

  const updateStudentData = async(student)=>{
    await updateStudent(
      student.id,
      student
    )
    setEditingStudent(null);
    fetchStudents();
  }

  const deleteStudentData = async(id) =>{
    await deleteStudent(id);
    fetchStudents();
  }


  return (
    <Container maxWidth="md">
      <Typography variant='h4' sx={{mt:3, mb:3}}>Student CRUD Application</Typography>
      <StudentForm addStudentsData={addStudentsData} editingStudent={editingStudent} updateStudentData={updateStudentData}/>
      <StudentList 
      students={students} 
      deleteStudentData={deleteStudentData} 
      editStudentData={setEditingStudent}/>
    </Container>
  );
}

export default App;
