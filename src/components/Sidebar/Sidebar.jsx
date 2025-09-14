import React, { useContext, useState } from 'react'
import './Sidebar.css'
import {assets} from '../../assets/assets'
import { Context } from '../../context/Context'
const Sidebar = () => {
    const[extented,setExtended] = useState(false);
    const {onSent, prevPrompts , setRecentPrompt , newChat} = useContext(Context);

     const loadPromt  = async (prompt) => {
        setRecentPrompt(prompt);
        await onSent(prompt);
    }


  return (
    <div className='sidebar'>
      <div className="top">
        <img onClick = {()=> setExtended(!extented)} className= 'menu' src= {assets.menu_icon} alt="Menu" />
        <div onClick={()=> newChat()} className="new-chat">
            <img src={assets.plus_icon} alt="new chat" />
            {extented ?  <p>New Chat</p> : null}
        </div>
        {extented ?  <div className="recent">
            <p className='recent-title'>Recent</p>
            {prevPrompts.map((item , index)=>(
                 <div onClick={()=> loadPromt(item)} className="recent-entry">
                <img src={assets.message_icon} alt="chat" />
                <p>{item.slice(0,18)}...</p>
            </div>
            ))}  
        </div> : null}
       
      </div>
      <div className="bottom">
        <div className="bottom-item recent-entry">
            <img src={assets.question_icon} alt="Question" />
            {extented ? <p>Help</p> : null}
        </div>
         <div className="bottom-item recent-entry">
            <img src={assets.history_icon} alt="History" />
            {extented ? <p>Activity</p> : null}

        </div>
         <div className="bottom-item recent-entry">
            <img src={assets.setting_icon} alt="Setting" />
            {extented ? <p>Settings</p> : null}
        </div>
      </div>
    </div>
  )
}

export default Sidebar
