import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { signIn  } from "../features/ConnectionSlice";

export const Login = () => {


  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user , isLoggedIn} = useSelector((state) => state.auth);

  console.log("user  state " , user)
  console.log("user  state length" , user.length)
  const [usersp, setUsers] = useState({});

  const [Dataset, setDataset] = useState({});

  console.log('usersp ' , usersp)
  
  console.log("isLoggedIn before send : " , isLoggedIn);
  let isEmptyObject = false


  JSON.stringify(usersp) === '{}'? isEmptyObject=true :isEmptyObject=false

  console.log("isEmptyObject " , isEmptyObject)
  


  //setDataset(usersp)
  /*
  useEffect(() => {
    console.log("effect usersp length " , usersp.length)
    if(Object.keys(usersp).length>0){
      console.log('plein : ' , Object.keys(usersp).length)
    }else{console.log('vide ' , Object.keys(usersp).length)}
    Object.keys(usersp).length ===  0 || undefined    ? setDataset({"name" : "no name" , "email" : "no mail"}): setDataset(usersp)
console.log("Dataset " , Dataset)
console.log("effect usersp " , usersp)
  }, [usersp , Dataset]);
  */
  const getUserData = (e) => {
    setUsers({ ...usersp, [e.target.name]: e.target.value });
  };



    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(signIn(usersp));
        console.log("usersp " , usersp);
        console.log("user " , user);
        console.log("isLoggedIn " , isLoggedIn);
       // navigate("/");
      };

 return (
      <div>

              <form className="w-50 mx-auto my-5" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control rounded"
                  placeholder="Enter Email"
                 onChange={getUserData}
                  required
                />
              </div>


              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="text"
                  name="password"
                  className="form-control outline:none rounded"
                  onChange={getUserData}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Submit
              </button>
              </form>
             
           
               



</div>

 )

}

export default Login