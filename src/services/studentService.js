import axiosInstance from "../api/axiosInstance"
//GET METHOD - READ
export const getStudents = () => {
    return axiosInstance.get("/students");
}
//POST METHOD - CREATE
export const addStudent = (student) => {
    return axiosInstance.post("/students", student)
}
//PUT METHOD - UPDATE
export const updateStudent = (id, student) => {
    return axiosInstance.put(`/students/${id}`, student);
}
//DELETE METHOD - DELETE
export const deleteStudent = (id) => {
    axiosInstance.delete(`/students/${id}`)
}