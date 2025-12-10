import React from 'react'
import '../../styles/form.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserRegister = () => {
   const navigate = useNavigate()
  const handleSubmit = async (e) => {
  e.preventDefault();
  
  const fullName = e.target.fullName.value;
  const email = e.target.email.value;
  const password = e.target.password.value;

  const response = await axios.post("http://localhost:3000/api/auth/user/register", {
    fullName: fullName,
    email,
    password
  },{
    withCredentials:true
  });
  
  console.log(response.data);
  navigate("/home");
}

  /*const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const fullName = e.target.fullName.value;
      const email = e.target.email.value;
      const password = e.target.password.value;

      const response = await axios.post("http://localhost:3000/api/auth/user/register", {
        fullName,
        email,
        password
      });

      console.log('✅ Success:', response.data);
      alert('Registration successful!');
      
      e.target.reset();
      
    } catch (error) {
      console.error('❌ Error:', error);
      alert('Registration failed: ' + (error.response?.data?.message || error.message));
    }
  };*/

  return (
    <div className="form-container">
      <h2>Create Account</h2>
      <p className="subtitle">Join FoodRush and discover amazing food</p>
      
      <form autoComplete="off" onSubmit={handleSubmit}>
        
        <div className="input-group">
          <input name="fullName" type="text" placeholder=" " required autoComplete="off" />
          <label>Full Name</label>
        </div>

        <div className="input-group">
          <input name="email" type="email" placeholder=" " required autoComplete="new-email" />
          <label>Email Address</label>
        </div>

        <div className="input-group">
          <input name="password" type="password" placeholder=" " required autoComplete="new-password" />
          <label>Password</label>
        </div>
        
        <button type="submit">Create Account</button>
      </form>
      
      <div className="alt-action">
        Already have an account? <a href="/user/login">Sign In</a>
      </div>
    </div>
  )
}

export default UserRegister
