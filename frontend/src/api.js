import axios from 'axios';

const API = axios.create({baseURL:'http://localhost:5000/api'});


//this interceptor grab the token from localstorage and put it in headers
API.interceptors.request.use((req)=>{ 
    const token= localStorage.getItem('token')
        if(token){
            req.headers.Authorization= `Bearer${token}`
        }
        return req
    })

export default API