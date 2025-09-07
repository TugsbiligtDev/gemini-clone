import { createContext, useState, useCallback } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompt, setPrevPrompt] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");
  const [error, setError] = useState("");

  const delayWords = useCallback((words) => {
    let index = 0;
    const wordInterval = setInterval(() => {
      if (index < words.length) {
        setResultData(
          (prev) => prev + (index === 0 ? words[index] : " " + words[index])
        );
        index++;
      } else {
        clearInterval(wordInterval);
      }
    }, 100);

    return wordInterval;
  }, []);

  const [typingAnimation, setTypingAnimation] = useState(true);

  const newChat = useCallback(() => {
    setLoading(false);
    setShowResult(false);
    setError("");
    setResultData("");
  }, []);

  const onSent = useCallback(
    async (prompt) => {
      try {
        setResultData("");
        setLoading(true);
        setShowResult(true);
        setError("");

        let response;
        if (prompt !== undefined) {
          response = await runChat(prompt);
          setRecentPrompt(prompt);
        } else {
          setPrevPrompt((prev) => [...prev, input]);
          setRecentPrompt(input);
          response = await runChat(input);
        }

        if (!response) {
          throw new Error("Empty response received");
        }

        let responseArray = response.split("**");
        let newResponse = "";
        for (let i = 0; i < responseArray.length; i++) {
          if (i === 0 || i % 2 !== 1) {
            newResponse += responseArray[i];
          } else {
            newResponse += "<b>" + responseArray[i] + "</b>";
          }
        }

        let finalResponse = newResponse.split("*").join("<br/>");

        setLoading(false);

        if (typingAnimation) {
          const words = finalResponse.split(" ");
          delayWords(words);
        } else {
          setResultData(finalResponse);
        }

        setInput("");
      } catch (err) {
        console.error("Error in onSent:", err);
        setError("Sorry, something went wrong. Please try again.");
        setLoading(false);
        setResultData("");
      }
    },
    [input, delayWords, typingAnimation]
  );

  const contextValue = {
    prevPrompt,
    setPrevPrompt,
    onSent,
    recentPrompt,
    setRecentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat,
    error,
    typingAnimation,
    setTypingAnimation,
  };

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
