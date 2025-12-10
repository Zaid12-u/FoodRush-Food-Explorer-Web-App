import React from 'react'
import '../../styles/form.css'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

const FoodPartnerLogin = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const email = e.target.email.value;
      const password = e.target.password.value;

      const response = await axios.post(
        "http://localhost:3000/api/auth/foodPartner/login",
        { email, password },
        { withCredentials: true }
      );

      console.log("Partner Login Success:", response.data);
      alert("Login successful!");

      navigate("/create-food");   // 👈 Partner dashboard route

    } catch (error) {
      console.error("Login Error:", error);
      alert("Login failed: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="form-container">
      <h2>Partner Login</h2>
      <p className="subtitle">Access your restaurant dashboard</p>

      <form autoComplete="off" onSubmit={handleSubmit}>

        <div className="input-group">
          <input 
            type="email" 
            name="email"
            placeholder=" " 
            required 
            autoComplete="new-email"
          />
          <label>Email Address</label>
        </div>

        <div className="input-group">
          <input 
            type="password" 
            name="password"
            placeholder=" " 
            required 
            autoComplete="new-password"
          />
          <label>Password</label>
        </div>

        <button type="submit">Login</button>
      </form>

      <div className="alt-action">
        New Partner? <a href="/foodPartner/register">Create Account</a>
      </div>
    </div>
  )
}

export default FoodPartnerLogin
