import React from 'react';
import chatIcon from '/src/assets/social-icons/chat.webp'; // Update with your chat icon path

const ChatButton = ({onClick}) => {
    
  return (
    <div className="chat-button">
      <a href="#">
        <img src={chatIcon} alt="Chat" onClick={onClick}/>
      </a>
    </div>
  );
};

export default ChatButton;
