import { createContext, useState } from "react";
import main from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
    const [input,setInput] = useState("");
    const [recentPrompt,setRecentPrompt] = useState("");
    const [prevPrompts,setPrevPrompts] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading,setLoading] = useState(false);
    const [result,setResult] = useState(""); 

    const delayPara = (index, nextWord) => {
        setTimeout(function() {
            setResult((prev) => prev + nextWord);
        }, 75 * index);

    }

    const newChat = () => {
        setLoading(false);
        setShowResult(false);
    }

    const onSent = async(prompt) => {
        setResult("");
        setLoading(true);
        setShowResult(true);
        let response;
        if(!prompt) {
            response = await main(input);
            setRecentPrompt(input);
            setPrevPrompts((prev) => [...prev, input]);

        }
        else{
            response = await main(prompt);
            setRecentPrompt(prompt);
  
        }
        let responseArr = response.split("**");
        let newArr = "";
        for(let i=0; i<responseArr.length; i++) {
            if(i%2 === 0) {
                newArr += responseArr[i];
            } else {
                newArr += "<b>" + responseArr[i] + "</b>";
            }
        }
        let newRespnse = newArr.split("*").join("</br>");
        let newRespnseArr = newRespnse.split(" ");
        for(let i=0; i<newRespnseArr.length; i++) {
            delayPara(i, newRespnseArr[i] + " ");
        }
        setLoading(false);
        setInput("");
    } 
    
    const cotextValue = {
        prevPrompts,
        setPrevPrompts,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        result,
        input,
        setInput,
        newChat     
    }

    return (
        <Context.Provider value={cotextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider;