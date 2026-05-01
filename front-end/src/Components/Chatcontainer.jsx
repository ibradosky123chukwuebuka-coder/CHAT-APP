import React, { useEffect, useState } from 'react'
import { FaYoutube } from 'react-icons/fa6';
import "../style.css";
import Chatlist from './Chatlist.jsx';
import Inputtext from './inputtext.jsx';
import UserLogin from './userlogin.jsx';
import socketIOClient from 'socket.io-client';

const Chatcontainer = () => {
    const[user, setUser] = useState(localStorage.getItem("user"))
    const socketio = socketIOClient("http://localhost:3002");
    const [chats, setchats] = useState([]);

    useEffect(() => {
        socketio.on("chat", (chats) => {
            setchats(chats)
        });
    });

    const sendToSocket = (chat) => {
        socketio.emit('chat', chat)
    }
    
    const addMessage = (chat) => {
        const newChat = {...chat,
                                 user: localStorage.getItem("user"), 
                                avatar: localStorage.getItem("avatar"),
                            };
            setchats([...chats, newChat])
            sendToSocket([...chats, newChat])
                      };

    const Logout = () => {
        localStorage.removeItem("user")
        localStorage.removeItem("avatar")
        setUser('')
    }


    return (
    <div >
        {user ?(
        <div className='App2'>
                <div className='chats_header'>
                    <h4>
                        Username: {user}
                    </h4>
                    <p>
                       <strong>CHAT BOT</strong>
                    </p>
                    <p className='chats_logout' onClick={Logout}>
                        <strong> Logout</strong>
                    </p>
                </div>
                <Chatlist  chats = {chats}/>
                 <Inputtext  addMessage = {addMessage}/>
        </div>
        ) : (
        <UserLogin setUser = {setUser} />
        )}
    </div>
  )
}

export default Chatcontainer