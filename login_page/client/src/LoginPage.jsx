import axios from "axios";
import { useState } from "react";
import './App.css';

function Login(){
 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const handlelogin = async () =>{
  try{
    const res = await axios.post("http://localhost:5000/api/login",{
        email,password
    });
    alert(res.data.message);
  }
  catch{
   alert("Login Failed...");
  }
 }

 return(
  <div class="login-container">
    <h1>Login Page</h1>
  <input onChange = {e=>setEmail(e.target.value)}/>
  <input type="password" onChange={e=>setPassword(e.target.value)}/>
  <button onClick={handlelogin}>Submit</button>
  </div>
 );
}

export default Login;