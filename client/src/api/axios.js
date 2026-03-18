import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000/api', // Pointing to the Express server
    withCredentials: true, // Crucial for sending cookies (JWT)
});

export default api;
