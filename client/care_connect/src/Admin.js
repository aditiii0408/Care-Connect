import {useState,useEffect} from "react";
import axios from "axios";

function Admin(){

    const [msg,setMsg] = useState([]);

    useEffect( () => {
let url = "http://localhost:8000/gf";
axios.get(url)
.then(res => {
     setMsg(res.data);
})
.catch(err => {
 setMsg("issue" +err);

});
},[]);

    return(
        <>
        <div className="container">
        <h1> List of Applications </h1>
        <table border={5}>
   <tr>
      <th> Name </th>
      <th> Age</th>
      <th> Contact </th>
      <th> Email </th>
      <th> Issue </th>
      <th> AI Summary </th>
   </tr>
{
 msg.map( (e) => (
 <>
 <tr> 
      <td> {e.name} </td>
      <td> {e.age} </td>
      <td> {e.contact} </td>
      <td> {e.email} </td>
      <td> {e.issue} </td>
      <td> {e.summary} </td>

 </tr>
 </>
))
}
</table>
</div>
        </>
    );
}
export default Admin;