import React, { useContext } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

const Main = () => {
  const { onSent, recentPrompt, showResult, loading, result, setInput, input } =
    useContext(Context);
  return (
    <div className="main">
      <div className="nav">
        <p>Dot AI</p>
        <img src={assets.user_icon} alt="profile" />
      </div>
      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p>
                <span>Hello, Dev.</span>
              </p>
              <p>How can I help you today?</p>
            </div>
            <div className="cards">
              <div className="card">
                <p>Suggest me a Place to visit in India</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card">
                <p>Brainstom team bonding activites for out work retreat</p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card">
                <p>Breifly summarize the concept of urban planning</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card">
                <p>Imporve the readability of fowllowing code </p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
        ) : (
          <div className="result">
            <div className="result-title">
                <img src= {assets.user_icon} alt="" />
                <p>{recentPrompt}</p>
            </div>
            <div className="result-data">
                <img src={assets.gemini_icon} alt="" />
                {loading ? <div className="loader">
                    <hr />
                    <hr />
                    <hr />
                </div> : <p dangerouslySetInnerHTML={{__html : result}}></p>}
            </div>
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Type your prompt here..."
            />
            <div>
              <img src={assets.gallery_icon} alt="" />
              <img src={assets.mic_icon} alt="" />
              <img onClick={() => onSent()} src={assets.send_icon} alt="" />
            </div>
          </div>
          <div className="bottom-info">
            <p>
              Dot AI may not give suitable results please reverify the results
              at you're end
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
