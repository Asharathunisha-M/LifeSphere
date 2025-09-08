import React, { useState } from "react";
import { Users, Megaphone } from "lucide-react"; // icons
import "./CommunityBoard.css";

function CommunityBoard() {
  const [posts, setPosts] = useState([]);
  const [message, setMessage] = useState("");

  const addPost = () => {
    if (message.trim() === "") return;
    setPosts([...posts, message]);
    setMessage("");
  };

  return (
    <div className="community-container">
      <h3 className="community-title">
        <Users size={22} className="icon-style" /> Community Board
      </h3>

      <div className="community-input">
        <input
          type="text"
          placeholder="Write a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={addPost}>Post</button>
      </div>

      <h4 className="posts-title">
        <Megaphone size={20} className="icon-style" /> Posts
      </h4>

      <ul className="posts-list">
        {posts.map((post, index) => (
          <li key={index}>{post}</li>
        ))}
      </ul>
    </div>
  );
}

export default CommunityBoard;
