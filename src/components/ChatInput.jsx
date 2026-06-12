import {Chatbot}from 'supersimpledev'
import { useState} from 'react'

export function ChatInput({chatMessages, setChatMessages}){
                const [inputText,setInputText] = useState('');
                function SaveInputText(event){
                        
                        setInputText(event.target.value)
                }
                function sendMessage()
                {
                    const newChatMessages = [
                        ...chatMessages,    //created copy of the array and added a new message
                        {
                            message:inputText,
                            sender:'user',
                            id: crypto.randomUUID()
                        }
                    ]
                      setChatMessages(newChatMessages);

                    const response = Chatbot.getResponse(inputText); // it's a custom library loaded above as chatbot.js
                    setChatMessages([
                        ...newChatMessages,    //created copy of the array and added a new message
                        {
                            message:response,
                            sender:'bot',
                            id: crypto.randomUUID()
                        }
                    ]);
                    setInputText('')
                }
                return (
                    <div className = "chat-input-container"> 
                    <input placeholder = "enter your query...." size = "30"
                    onChange={SaveInputText}
                    value={inputText}
                    className="chat-Input"/>
                    <button onClick={sendMessage}
                    className="send-button">Send</button>
                    </div>
                );
            }