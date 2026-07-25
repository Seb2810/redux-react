import React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { createUser } from "./../features/UserSlice";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form"


const Create = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [usersp, setUsers] = useState({});


    const registerOptions = {
        name: { required: "Name is required" },
        email: { required: "Email is required" },
        age: { required: "Email is required" ,
                pattern: /18|19|[2-9][0-9]|\\d{3,}/ , 
         },
        password: {
          required: "Password is required",
          minLength: {
            value: 8,
            message: "Password must have at least 8 characters"
          }
        },
        gender : { required: "gender is required"}
      };

    const { register, handleSubmit, formState: { errors } } = useForm();

const handleRegistration = (data) =>{
if(Object.keys(data).length>0){
    dispatch(createUser(data));
    console.log(data);
    navigate("/all");

}else{
    console.log('error')
}
  
} 
  
    const getUserData = (e) => {
      setUsers({ ...usersp, [e.target.name]: e.target.value });
    };
  
    /* handleSubmit = (e) => {
      e.preventDefault();

      console.log('usersp : ' , usersp)
      dispatch(createUser(usersp));
      console.log(usersp);
      navigate("/read");
    };*/
 

  
    return (
      <div className="vh-100 text-center ">
        <h2 className="mt-3">Fill the details of User </h2>
        <form className="w-50 mx-auto my-5" onSubmit={handleSubmit(handleRegistration)}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              className="form-control outline:none rounded"
              placeholder="Enter name"
              {...register('name', registerOptions.name) }
              onChange={getUserData}
              required
            />

<small className="text-danger">
          {errors?.name && errors.name.message}
        </small>

          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control rounded"
              placeholder="Enter Email"
              {...register('email', registerOptions.email) }
              onChange={getUserData}
              required
            />

<small className="text-danger">
          {errors?.email && errors.email.message}
        </small>

          </div>
          <div className="mb-3">
            <label className="form-label">Age</label>
            <input
              type="text"
              name="age"
              placeholder="Enter Age"
              className="form-control rounded"
              {...register('age', registerOptions.age) }
              onChange={getUserData}
              required
            />

<small className="text-danger">
          {errors?.age && errors.age.message}
        </small>

          </div>
          <div className="mb-3">
            <input
              className="form-check-input mx-1 "
              name="gender"
              value="Male"
              type="radio"
              {...register('gender', registerOptions.gender) }
              onChange={getUserData}
              required
            />
       

            <label className="form-check-label">Male</label>
          </div>
          <div className="mb-3">
            <input
              className="form-check-input mx-1"
              name="gender"
              value="Female"
              type="radio"
              {...register('gender', registerOptions.gender) }
              onChange={getUserData}
            />
            <label className="form-check-label">Female</label>
          </div>
  
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>
    );
  };
  
  export default Create;