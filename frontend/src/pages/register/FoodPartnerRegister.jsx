import React from 'react'
import '../../styles/form.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const FoodPartnerRegister = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const name = e.target.fullName.value;
      const contactName = e.target.contactName.value;
      const address = e.target.address.value;
      const phone = e.target.phone.value;
      const email = e.target.email.value;
      const password = e.target.password.value;

      const response = await axios.post(
        "http://localhost:3000/api/auth/foodPartner/register",
        {
          name,
          contactName,
          address,
          phone,
          email,
          password
        },
        { withCredentials: true }
      );

      console.log(response.data);
      alert("Food Partner Registered Successfully!");

      navigate("/create-food");

    } catch (error) {
      console.error("Registration error:", error);
      alert(
        "Registration failed: " +
          (error.response?.data?.message || error.message)
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Create Account</h2>
      <p className="subtitle">Manage your restaurant with ease — sign in below</p>

      <form autoComplete="off" className="form-grid" onSubmit={handleSubmit}>

        <div className="input-group">
          <input name="fullName" type="text" placeholder=" " required autoComplete="off" />
          <label>Restaurant Name</label>
        </div>

        <div className="input-group">
          <input name="contactName" type="text" placeholder=" " required />
          <label>Contact Name</label>
        </div>

        <div className="input-group">
          <input name="address" type="text" placeholder=" " required />
          <label>Address</label>
        </div>

        <div className="input-group">
          <input name="phone" type="tel" placeholder=" " required />
          <label>Phone Number</label>
        </div>

        <div className="input-group">
          <input name="email" type="email" placeholder=" " required autoComplete="new-email" />
          <label>Email Address</label>
        </div>

        <div className="input-group">
          <input name="password" type="password" placeholder=" " required autoComplete="new-password" />
          <label>Password</label>
        </div>

        <button type="submit" className="form-grid-full">Create Account</button>

      </form>

      <div className="alt-action">
        Already have an account? <a href="/foodPartner/login">Sign In</a>
      </div>

    </div>
  );
};

export default FoodPartnerRegister;
