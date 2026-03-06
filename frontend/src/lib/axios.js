import axios from "axios";
const api = axios.create({
    //baseURL: 'http://localhost:3000'
    baseURL:'https://mern-hospital-visitor-management-system.onrender.com/'
    
})
export default api
