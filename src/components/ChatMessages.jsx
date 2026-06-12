import { useRef, useEffect} from 'react'
import {ChatMsg} from './ChatMsg'

export function ChatMessages({chatMessages}){
                const chatMessagesRef = useRef(null);
                useEffect(() => {
                    const containerElem = chatMessagesRef.current
                if (containerElem)
            {
                containerElem.scrollTop = containerElem.scrollHeight;
            }},[chatMessages]
                );
                return (
                    <div className="chat-messages-container" ref={chatMessagesRef}>
               
                {chatMessages.map((chatMessage) =>
                    {
                        return(
                            <ChatMsg
                            message = {chatMessage.message}
                            sender = {chatMessage.sender}
                            key = {chatMessage.id}
                            />
                        
        );}
                )}
                </div>
                );
            }