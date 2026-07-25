import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { showUser ,deleteUser ,updateUser } from "./../features/UserSlice";
import { useLocation, useNavigate } from "react-router-dom";
import CustomModal from "./customModal";
import ReactPaginate from "react-paginate";
import { AiFillLeftCircle, AiFillRightCircle } from "react-icons/ai";
import { IconContext } from "react-icons";
import "./homecss.css";

const Home = () => {

  const { users} = useSelector((state) => state.app);
  const [radioData, setRadioData] = useState("");
  //modalwindow
  const [id, setId] = useState();
//modal window
  const [showPopup, setShowPopup] = useState(false);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();

  //Pagination
  //npm i react-paginate
  //npm install react-icons --save
  const [page, setPage] = useState(0);
  const [filterData, setFilterData] = useState();
  const n = 2;


  const handleUpdate = (e) => {

    e.preventDefault();

 const valeur = e.target.value

 console.log('valeur : ' , valeur)

  navigate(`/update/${valeur}`, { state: { id: valeur } })
  }

  const openModal = (elementId) => {
  console.log('open modal')
  setId(elementId);
  setShowPopup(true);
  };



  useEffect(() => {
    dispatch(showUser());
  }, []);



  useEffect(() => {
    setFilterData(
      users.filter((item, index) => {
        return (index >= page * n) & (index < (page + 1) * n);
      })
    );
  }, [page, users]);

    return (
      <div>
      {showPopup && (
        <CustomModal
          id={id}
          showPopup={showPopup}
          setShowPopup={setShowPopup}
        />
      )}

<h2 className="py-3">All User</h2>
      <input
        class="form-check-input mx-1"
        name="gender"
        checked={radioData === ""}
        type="radio"
        onChange={(e) => setRadioData("")}
      />
      <label class="form-check-label mx-2">All</label>
      <input
        class="form-check-input mx-1"
        name="gender"
        checked={radioData === "Male"}
        value="Male"
        type="radio"
        onChange={(e) => setRadioData(e.target.value)}
      />
      <label class="form-check-label mx-2">Male</label>
      <input
        class="form-check-input mx-1"
        name="gender"
        value="Female"
        checked={radioData === "Female"}
        type="radio"
        onChange={(e) => setRadioData(e.target.value)}
      />
      <label class="form-check-label mx-2">Female</label>
         
         <div className="d-flex mx-5 justify-content-center gap-3 flex-wrap pb-5 mt-3">
        {filterData && filterData.filter((element) => {
          if (radioData === "Male") {
            return element.gender === radioData;
          } else if (radioData === "Female") {
            return element.gender === radioData;
          } else return element;
        }) 
        .map((element) => (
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

                <button
                    className="card-link btn btn-outline-primary btn-sm "
                    onClick={() => openModal(element.id)}
                  >
                    View
                  </button>

                <button
                    className="card-link btn btn-outline-danger btn-sm "
                    onClick={() => dispatch(deleteUser(element.id))}
                  >
                    Delete
                  </button>

                  <button
                    className="card-link btn btn-outline-danger btn-sm "
                    onClick={(handleUpdate)} value={(element.id)}
                  >
                    Update
                  </button>
                </div>
                   
                
            ))}
      </div>
      <ReactPaginate
        containerClassName={"pagination"}
        activeClassName={"active"}
        pageClassName={"page-item"}
        onPageChange={(event) => setPage(event.selected)}
        breakLabel="..."
        pageCount={Math.ceil(users.length / n)}
        previousLabel={
          <IconContext.Provider value={{ color: "#B8C1CC", size: "36px" }}>
            <AiFillLeftCircle />
          </IconContext.Provider>
        }
        nextLabel={
          <IconContext.Provider value={{ color: "#B8C1CC", size: "36px" }}>
            <AiFillRightCircle />
          </IconContext.Provider>
        }
      />



      </div>
    )
  }
 
  export default Home