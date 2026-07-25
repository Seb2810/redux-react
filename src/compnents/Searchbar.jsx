import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchUser } from "./../features/UserSlice";
import { useLocation, useNavigate } from "react-router-dom";

export const Searchbar = () => {

  const { users, loading, searchData } = useSelector((state) => state.app);

  const [searchDatap, setSearchData] = useState("");
  
  const navigate = useNavigate();

  const dispatch = useDispatch();

/*  useEffect(() => {
    dispatch(searchUser(searchDatap));
  }, [searchDatap]);
*/

const handleInputChange = (event) => {
  event.preventDefault();
    setSearchData(event.target.value);
  };


  const handleSubmitForm = (e) => {

    e.preventDefault();

    setSearchData(e.target.value)

   navigate(`/single/${searchDatap}`, { state: { name: searchDatap } })
  }


    return (

<div>
<label for="input-search">Search by user name : &nbsp;</label>
<input
      name="input-search"  className="form-control  mobile-only "
   
        value={searchDatap} onChange={handleInputChange}
       
      />

<button onClick={(handleSubmitForm)}>submit</button>

</div>

    )

}
export default Searchbar