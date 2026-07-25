 import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector, useDispatch  } from "react-redux"
import{showUserId} from "./../features/UserSlice"

export const Single = () => {
	//const moreInfo = useGetSingleQuery(user.id);
  //const [idPost, setIdPost] = useState("");
  const {named, users, loading, searchData , nameuser } = useSelector((state) => state.app);

const[Named, SetNamed] = useState("");

  console.log('nameuser ' , nameuser)

  const dispatch = useDispatch();

  const navigate = useNavigate();
    
  const {state} = useLocation();


  const { name } = state; // Read values passed on state

  //named.useState(state)
 
  console.log('name send by search bar : ' , name)



  useEffect(() => {
    dispatch(showUserId(name));
  }, [name]);
  
  
//console.log(" moreInfo ", moreInfo.currentData[0].id ,"--" , moreInfo.currentData[0].name) 
	return (

       <div>
     hello : {name }


      
     <div className="d-flex mx-5 justify-content-center gap-3 flex-wrap pb-5 mt-3">
        {nameuser && nameuser.map((element) => (
              <div className="card  read-class" key={element.id}>
                <h5 className="card-title mt-3">{element.name}</h5>
                <div className="card-body ">
                  <p className="card-text text-left text-secondary">
                    Email: {element.email}
                  </p>
                  <p className="card-text text-left text-secondary">
                    Gender: {element.gender}
                  </p>
                </div>
                </div>
                
            ))}
      </div>
		</div>
	);
};

export default Single;