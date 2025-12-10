import React from 'react'
import UserRegister from "../pages/user/UserRegister";
import UserLogin from "../pages/user/UserLogin";
import FoodPartnerRegister from "../pages/register/FoodPartnerRegister";
import FoodPartnerLogin from "../pages/register/FoodPartnerLogin";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from '../pages/general/Home';
import CreateFood from '../pages/foodpartner/CreateFood';
import Profile from '../pages/foodpartner/Profile';
import Welcome from '../pages/general/Welcome';


const AppRouter = () => {
  return (


    <Router>
      <Routes>
         <Route path="/" element={<Welcome />} />
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />

        <Route path="/foodPartner/register" element={<FoodPartnerRegister />} />
        <Route path="/foodPartner/login" element={<FoodPartnerLogin />} />
        <Route path="/home" element={<Home />} />
        <Route path="/create-food" element={<CreateFood />} />
         <Route path="/foodPartner/profile/:id" element={<Profile />} />
      </Routes>
    </Router>
  )
}

export default AppRouter
