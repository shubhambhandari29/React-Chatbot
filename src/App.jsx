import { useState} from 'react'
import './App.css'
import {ChatInput} from './components/ChatInput'
import { ChatMessages } from './components/ChatMessages';

function App() {
                const array = useState([]);
                    //const chatMessages = array[0]; // array has two values, 0 has current data. 
                    //const setChatMessages = array[1];  //this ris a function whcih updates existing data
                    const [chatMessages, setChatMessages] = array;
                return (
                    <div className="app-container">
        
        <ChatMessages chatMessages={chatMessages}/>
        <ChatInput chatMessages={chatMessages} setChatMessages={setChatMessages}/>
        </div>
                )
            } 

export default App
