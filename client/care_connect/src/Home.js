import {useState,useRef} from "react";
import axios from "axios";
import {ToastContainer,toast} from "react-toastify";

function Home() 
{

    const rName = useRef();
    const rAge = useRef();
    const rContact = useRef();
    const rEmail = useRef();
    const rSupport = useRef();
    const rIssue = useRef();

    const [name,setName] = useState("");
    const [age,setAge] = useState("");
    const [contact,setContact] = useState("");
    const [email,setEmail] = useState("");
    const [support, setSupport] = useState("");
    const [issue,setIssue] = useState("");
    const [msg,setMsg] = useState("");

    const hName = (event) => {setName(event.target.value);}
    const hAge = (event) => {setAge(event.target.value);}
    const hContact = (event) => {setContact(event.target.value);}
    const hEmail = (event) => {setEmail(event.target.value);}
    const hSupport = (event) => {setSupport(event.target.value);}
    const hIssue = (event) => {setIssue(event.target.value);}
    const hMsg = (event) => {setMsg(event.target.value);}

const save = (event) => {
    event.preventDefault();

    if(name === ""){
        toast.error("Please enter your name",{"autoClose":1000});
        setMsg("");
        rName.current.focus();
        return;
    }

    if(name.trim() === ""){
        toast.error("Name cannot be blank spaces",{"autoClose":1000});
        setMsg("");
        rName.current.focus();
        return;
    }

     if(age === ""){
        toast.error("Age cannot be empty",{"autoClose":1000});
        setMsg("");
        rAge.current.focus();
        return;
    }

    if(contact === ""){
        toast.error("Age cannot be empty",{"autoClose":1000});
        setMsg("");
        rContact.current.focus();
        return;
    }

    if(email === ""){
        toast.error("Age cannot be empty",{"autoClose":1000});
        setMsg("");
        rEmail.current.focus();
        return;
    }

    let url="https://care-connect-kk45.onrender.com/save";
    let data = {name,age,contact,email,issue};
    axios.post(url,data)
    .then(res => {
        setMsg("Your application has been received. We'll contact you soon. ");
        setName("");
        setAge("");
        setContact("");
        setEmail("");
    })
    .catch(err => {
        setMsg("issue"+err);
    });

}

return(
<>
<ToastContainer/>
<div className="container">
<h1> Care Connect </h1>
<br/> <br/>
<h2> Patient Support Form </h2>


<form onSubmit={save}>

<label> Name : </label>
<input type="text" onChange={hName} ref={rName} />
<br/> <br/>

<label>Age : </label>
<input type="number" onChange={hAge} ref={rAge} />
<br/><br/>

<label>Contact Number : </label>
<input type="number" onChange={hContact} ref={rContact} />
<br/><br/>

<label>Email : </label>
<input type="email" onChange={hEmail} ref={rEmail} />
<br/><br/>

<label>Type of Support required : </label>
<input type="radio" name="support" value="MA" onChange={hSupport} ref={rSupport}/>Medical Assistance
<input type="radio" name="support" value="CS" onChange={hSupport} ref={rSupport}/>Caregiver Support 
<input type="radio" name="support" value="GQ" onChange={hSupport} ref={rSupport} />General Query
<br/><br/>

<label>Describe your issue: </label>
<textarea rows="10" cols="10" onChange={hIssue} ref={rIssue}></textarea>
<br/><br/>
<input type="submit" value="Submit application" />

</form>

<h2>{msg}</h2>
</div>
</>
);
}
export default Home;