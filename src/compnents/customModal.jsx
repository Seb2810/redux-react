import React from "react";
import { useEffect, useState ,setState} from "react";
import { useSelector, useDispatch  } from "react-redux"
import{Loading} from "./Loading"
import "./customModal.css";
import{showUserById} from "./../features/UserSlice"

const CustomModal = ({ id, setShowPopup }) => {

  const [isLoading, setIsLoading] = useState(true);
      //const [showPopup, setShowPopup] = useState();
      
 console.log("modal id : " , id)
 //console.log("modal setShowPopup : " , showPopup)
 console.log("modal setShowPopup : " , setShowPopup)
 //setShowPopup.useState(showPopup)

 const {named, users, loading, searchData , nameuser } = useSelector((state) => state.app);

 const dispatch = useDispatch();

 console.log('nameuser  name' , nameuser)

 useEffect(() => {
    dispatch(showUserById(id));
  }, [id]);

  console.log('nameuser after call ' , nameuser)

  return (
    <div>

{!nameuser? "error": nameuser.map((post) =>
    <div className="modalBackground">
    <div className="modalContainer">
      <img
        className="modal-image"
        src="https://image.pngaaa.com/419/263419-middle.png"
        alt=""
      />

            <h2>{post.name}</h2>
            <p>Email: {post.email}</p>
            <p>Gender: {post.gender}</p>
            <p>Age: {post.age}</p>
   
            <button className="btn btn-danger" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
            )}
             

 </div>
 );

};

export default CustomModal;