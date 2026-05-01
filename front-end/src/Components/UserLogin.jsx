import React, { useState } from 'react';
import {FaReact} from 'react-icons/fa6';
import "../style.css";
import bird from "../assets/bird.jpg";

const UserLogin = ({setUser}) => {
    const [userName, setUserName] = useState()
    const handleUser = () => {
        if(!userName) return;
        localStorage.setItem('user', userName)
        setUser(userName)
        localStorage.setItem('avatar', {bird} )
    }
  return (
    <div className='login_container'>
        <div className='login_title'>
            <FaReact className='login_icon'/>
            <h1> Chat Bot</h1> 
        </div>
        <div className='login_form'>
            <input type="text"  placeholder='Pls enter a unique name'
            onChange={(e) => setUserName(e.target.value)}/>
            <button onClick={handleUser}> Login </button>
        </div>
    </div>
  )
}

export default UserLogin