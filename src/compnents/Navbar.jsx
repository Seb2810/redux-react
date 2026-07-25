import { Link } from "react-router-dom";



 export const Navbar = () => {



   return (


<div>
<h1> CRUD  WITH REDUX SLICE</h1>
     <nav>
       <ul>
         <li>
           <Link to="/">Welcome</Link>
         </li>
         <li>
           <Link to="/all">Home</Link>
         </li>
         <li>
           <Link to="/add">Create User</Link>
         </li>
       </ul>
     </nav>
</div>
 




   );
 }

 export default Navbar