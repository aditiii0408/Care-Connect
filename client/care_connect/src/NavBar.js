import {Link} from "react-router-dom";

function NavBar(){

    return(

        <div className="nav">
            <Link to ="/">Home</Link>
            <Link to = "/admin">Admin Dashboard</Link>
        </div>

    );
}
export default NavBar;

