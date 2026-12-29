import { useState, type ChangeEvent, type SubmitEvent} from "react";

const Register = () => {
  const [form,setForm] = useState({name:"",email:"",password:"",role:"USER"})

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
     setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>)=>{
      e.preventDefault();
      console.log(form);
      // Create the login data object
      const loginData = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role
      }
        fetch("http://localhost:8000/auth/register",{
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify(loginData)
        }).then(res=>res.json()).then(data=>{
          console.log(data);
        }).catch(err=>{
          console.log(err);
        })
  }

  return ( 
    <div>Register
        <form onSubmit={handleSubmit}>
            <input name="name" type="text" placeholder="name" value={form.name} onChange={handleChange}/><br/>
            <input name="email" type="email" placeholder="email" value={form.email} onChange={handleChange}/><br/>
            <input name="password" type="password" placeholder="password" value={form.password} onChange={handleChange}/><br/>
          <select name="role" value={form.role} onChange={handleChange}><br/>
              <option value="USER" >USER</option>
              <option value="ORGANIZER">ORGANIZER</option>
              <option value="ADMIN">ADMIN</option>
          </select>
            <button type="submit">Register</button>
        </form>
    </div>

  )
}

export default Register