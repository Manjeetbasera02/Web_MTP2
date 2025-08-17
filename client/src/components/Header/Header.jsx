import React from "react";
import "./Header.css";
import kgp_logo from "../../Logo/IIT_Kharagpur_Logo.svg.png";
import { Link } from 'react-router-dom';

import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const eventhandler = (e)=> {
    console.log(e.target.value);
    const selected = e.target.value
    if(!selected) {
      return ;
    }
    navigate(`/${selected}`)

    console.log('working')
  }

  return (
    <div className="Headercontainer">
      <div className="home">
        <Link to='/'>Home</Link>
      </div>

      <div className="options">
      <select name="" id="" onClick={eventhandler}>

         <option value="">Select Problem</option>
         <option value="question1">Machining time and machining economics 1</option>
         <option value="question2">Machining time and machining economics 2</option>
         <option value="question3">Introduction to Machining</option>
         <option value="question4">Cutting Temperature</option>
         <option value="question5">Cutting force</option>
         <option value="question7">Kinematics of Lathe</option>
       </select>
      </div>

      <div className="kgplogo">
        <img src={kgp_logo} alt="IIT Kgpe" />
      </div>
    </div>
  )
}

export default Header;
