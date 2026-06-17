import axios from 'axios'
export const api = axios.create({ baseURL: 'http://localhost:8080' })
export const getSavedStudent = () => JSON.parse(localStorage.getItem('student') || 'null')
export const saveStudent = (student) => localStorage.setItem('student', JSON.stringify(student))
export const logoutStudent = () => localStorage.removeItem('student')
