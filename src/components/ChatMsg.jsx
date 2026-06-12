import RobotProfileImage from '../assets/bot.webp'
import UserProfileImage from '../assets/user.webp'

export function ChatMsg({message,sender}){
                return(
                    <div className={sender ==='user'? 'chat-message-user':'chat-message-bot'}>
                        {sender === "bot" &&<img src={RobotProfileImage} className="chat-message-profile"></img>}  
                        <div className="chat-message-text">
                    {message}
                    </div>
                    {sender === "user" && 
                    (<img src={UserProfileImage} className="chat-message-profile"></img>)}  
                    </div>
                )
            }