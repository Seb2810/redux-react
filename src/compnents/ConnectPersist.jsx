import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { signIn  } from "../features/ConnectionSlice";
import {Login} from "./Login"
import {Logged} from "./Logged"

export const Connected = () => {


  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user , isLoggedIn} = useSelector((state) => state.auth);

  console.log("user  state " , user)

  
  






 return (
    <div>
{isLoggedIn===false ? <Login/> :  <Logged/>}

    </div>

 )

}

export default Connected