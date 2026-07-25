import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector, useDispatch  } from "react-redux"
import{showUserById , updateUser} from "./../features/UserSlice"

//pass the state nameuser to the setter updateData use effect if id / then create a const newData
//to update the state with passing nameuser in aspread array to update each value
//use  updateData to validate input and newData to make input change

export const Update = () => {
	
  const {named, users, loading, searchData , nameuser } = useSelector((state) => state.app);

const[Named, SetNamed] = useState("");

console.log('users ' , users)


const [updateData, setUpdateData] = useState({});

  console.log('nameuser ' , nameuser)

  const dispatch = useDispatch();

  const navigate = useNavigate();
    
  const {state} = useLocation();


  const { id } = state; // Read values passed on state

  //named.useState(state)
 
  console.log('id send by home : ' , id)

  
  useEffect(() => {
    dispatch(showUserById(id));
  }, [dispatch, id]);


  useEffect(() => {
    if (id) {
    
      setUpdateData(nameuser[0]);
    }
  }, [id, nameuser]);

  const newData = (e) => {
    setUpdateData({ ...nameuser[0], [e.target.name]: e.target.value });
  };



  
  //console.log('nameuser after call ' , nameuser[0].name)



  // notwokin  rerender setUpdateData(nameuser)

console.log('updateData  after call ' , updateData)


  const handleSubmit = (e) => {
    e.preventDefault();
 dispatch(updateUser(updateData));
    console.log(newData);

   navigate("/all");
  };
//console.log(" moreInfo ", moreInfo.currentData[0].id ,"--" , moreInfo.currentData[0].name) 
	return (

       <div>
     hello : {id }


      
     <div className="d-flex mx-5 justify-content-center gap-3 flex-wrap pb-5 mt-3">
        
            <div className="vh-100 text-center ">
            <h2 className="mt-3">Edit details of User </h2>
            <form className="w-50 mx-auto my-5" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control outline:none rounded"
                 
                  value={updateData && updateData.name}
               
                 onChange={(e) => newData(e)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control rounded"
                  placeholder="Enter Email"
                  value={updateData && updateData.email}
                  onChange={newData}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Age</label>
                <input
                  type="text"
                  name="age"
                  placeholder="Enter Age"
                  className="form-control rounded"
                  value={updateData && updateData.age}
                  onChange={newData}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  className="form-check-input mx-1 "
                  name="gender"
                  value="Male"
                  type="radio"
                  checked={updateData && updateData.gender === "Male"}
                  onChange={newData}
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
                  checked={updateData && updateData.gender === "Female"}
                  onChange={newData}
                />
                <label className="form-check-label">Female</label>
              </div>
      
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </form>
          </div>
                
          
      </div>
		</div>
	);
};

export default Update