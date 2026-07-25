import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { signOut } from "../features/ConnectionSlice";

export const Logged = () => {


  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user , isLoggedIn} = useSelector((state) => state.auth);

  console.log("user  state " , user)
 
  
  console.log("isLoggedIn before send : " , isLoggedIn);

    const handleLogout = (e) => {
        e.preventDefault();
        dispatch(signOut());
   
        console.log("isLoggedIn " , isLoggedIn);
       // navigate("/");
      };

 return (
    <div className="logout">
    <h1>
      Welcome <span className="user_name">{user.email}</span>
    </h1>{""}
    <button className="logout_button" onClick={(e) => handleLogout(e)}>
      Logout
    </button>
  </div>

 )

}

export default Logged