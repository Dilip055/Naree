import React from "react";
import chatimg from "/src/assets/chat-img.jpg";
import { CiPhone } from "react-icons/ci";
import { MdOutlineEmail } from "react-icons/md";

const ChatSupport = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="chat-overlay" onClick={onClose}>
      <div className="chat-modal" onClick={(e) => e.stopPropagation()}>
        <div className="chat-content">
          {/* ❌ Close Button */}
          <button className="close-btn" onClick={onClose}>×</button>

          {/* 🔹 Header */}
          <div className="chat-header">
            <img src={chatimg} alt="Store" className="store-image" />
            <h2>How can we help you today?</h2>
            <p>Select a category so we can serve you better.</p>
          </div>

         
          <div className="chat-options">
            <div className="chat-option">
              <CiPhone className="chat-icon" />
              <div>
                <h3>Talk to us</h3>
                <p>Call us for quick answers from our support team.</p>
              </div>
            </div>

            <div className="chat-option">
              <MdOutlineEmail className="chat-icon" />
              <div>
                <h3>Write to us</h3>
                <p>Email us at support@example.com and we’ll get back to you.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatSupport;
