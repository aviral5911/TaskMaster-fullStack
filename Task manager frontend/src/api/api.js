// this is like a centralized api configuration where we set the base url api and add the interceptor as well


import axios from "axios";

// base URL setup
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

// Interceptor that would add jwt token if present 
API.interceptors.request.use((req)=>{
    const token = localStorage.getItem("token");

    if(token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req
});

export default API;











