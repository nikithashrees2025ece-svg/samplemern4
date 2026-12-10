import React, { useState } from 'react'
import {z} from 'zod';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const Login = () => {
  const [user,setUser]=useState({
    email: "",
    password: ""
});

  const navigate = useNavigate();
  const API = 'https://samplemern4.onrender.com'

  const userSchema=z.object({
      email : z.string().email("Invalid Email"),
      password : z.string().min(8,"Enter atleast 8 Characters")
  })
  const handleChange =(e)=>{
    const{name,value} = e.target;
    setUser({...user,[name]:value});
  }
  const handleSubmit = async (e)=>{
    e.preventDefault();
    const response = userSchema.safeParse(user);
    if(response.success){
      try{
    const userData = await axios.post(`${API}/user/login`,user,{
      withCredentials:true

    });

    if(!userData){
      alert('Invalid Login');
    }
    alert('Login Successful');
    navigate('/dashboard');
  }catch(err){
    alert(err);
  }
}
    else
    {
      alert(data.error.issues[0].message);
      console.log(data) ;
    }
    
  }
  return (
    <div>
        <form onSubmit={(e)=>handleSubmit(e)}>
            <label>Email : </label>
            <input type="email" 
             placeholder='Enter The Email' 
             name ='email'
             value = {user.email}
             onChange={(e)=>handleChange(e)}
             />
            <br/><br/>
            <label>Password : </label>
            <input type="password" 
            placeholder='Enter The Password' 
            name='password'
            value ={user.password}
            onChange={(e)=>handleChange(e)}
            />
            <br/><br/>
            <button type='Submit'>Submit</button>
        </form>
        
    </div>
  )
}

export default Login