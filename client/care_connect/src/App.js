import logo from './logo.svg';
import './App.css';
import Home from "./Home";
import NavBar from "./NavBar";
import Admin from "./Admin";
import {BrowserRouter,Routes,Route} from "react-router-dom";


function App() {
  return (
    <BrowserRouter>
    <NavBar/>

     <Routes>

      <Route path="/" element = {<Home/>} />
      <Route path="/admin"  element = {<Admin/>} />
      <Route path="*" element = {<Home/>} />

     </Routes>
    </BrowserRouter>
  

  );
}

export default App;
