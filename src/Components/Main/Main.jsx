import { useContext } from "react";
import { assets } from "../../../public/assets/assets";
import { Context } from "../../context/Context";

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input,
    error, // Added: error handling
  } = useContext(Context);

  // Handle Enter key press for better UX
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey && input.trim()) {
      e.preventDefault();
      onSent();
    }
  };

  // Predefined suggestion prompts for better UX
  const suggestions = [
    {
      text: "Explain quantum physics in simple terms",
      icon: assets.compass_icon,
    },
    {
      text: "Creative writing tips for beginners",
      icon: assets.bulb_icon,
    },
    {
      text: "Help me write a professional email",
      icon: assets.message_icon,
    },
    {
      text: "Debug this JavaScript code",
      icon: assets.code_icon,
    },
  ];

  const handleSuggestionClick = (suggestionText) => {
    setInput(suggestionText);
    onSent(suggestionText);
  };

  return (
    <div className="flex-1 min-h-screen pb-[15vw] relative">
      <div className="flex items-center justify-between text-xl p-5 text-[#585858]">
        <p>Gemini</p>
        <img
          src={assets.user_icon}
          alt="User profile"
          width={40}
          className="rounded-full"
        />
      </div>
      <div className="max-w-[900px] m-auto">
        {!showResult ? (
          <>
            <div className="my-12 mx-0 text-6xl text-[#c4c7c5] font-medium p-5">
              <p>
                <span className="bg-gradient-to-r from-[#4b90ff] to-[#ff5546] bg-clip-text text-transparent">
                  Hello, Dev{" "}
                </span>{" "}
              </p>
              <p>How can I help you today?</p>
            </div>
            <div className="grid grid-cols-auto-fill-180 gap-4">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion.text)}
                  className="h-[200px] p-4 bg-[#f0f4f9] rounded-xl relative cursor-pointer hover:bg-[#dfe4ea] transition-colors duration-200"
                >
                  <p className="text-[#585858] text-base">{suggestion.text}</p>
                  <img
                    src={suggestion.icon}
                    alt=""
                    width={35}
                    className="p-1 absolute bg-white rounded-2xl bottom-2.5 right-2.5"
                  />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="px-[5%] max-h-[70vh] overflow-y-scroll scrollbar-hide">
            <div className="my-10 mx-0 flex items-start gap-5">
              <img
                src={assets.user_icon}
                alt="User"
                className="w-10 h-10 rounded-full"
              />
              <p className="text-lg font-medium text-gray-700">
                {recentPrompt}
              </p>
            </div>

            <div className="flex items-start gap-5">
              <img
                src={assets.gemini_icon}
                alt="Gemini"
                className="w-10 h-10"
              />
              {loading ? (
                <div className="w-full flex flex-col gap-2.5">
                  <hr className="rounded-sm border-none bg-gradient-to-r from-blue-300 via-white to-blue-300 bg-[length:800px_50px] h-5 animate-pulse" />
                  <hr className="rounded-sm border-none bg-gradient-to-r from-blue-300 via-white to-blue-300 bg-[length:800px_50px] h-5 animate-pulse" />
                  <hr className="rounded-sm border-none bg-gradient-to-r from-blue-300 via-white to-blue-300 bg-[length:800px_50px] h-5 animate-pulse" />
                </div>
              ) : error ? (
                <div className="text-red-500 bg-red-50 p-3 rounded-lg">
                  <p>{error}</p>
                  <button
                    onClick={() => onSent(recentPrompt)}
                    className="mt-2 text-sm text-blue-600 hover:text-blue-800 underline"
                  >
                    Try again
                  </button>
                </div>
              ) : (
                <p
                  className="text-base leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: resultData }}
                ></p>
              )}
            </div>
          </div>
        )}

        <div className="absolute bottom-0 w-full max-w-[900px] py-0 px-5 m-auto">
          <div className="flex items-center justify-between gap-5 bg-[#f0f4f9] py-2.5 px-5 rounded-[50px]">
            <input
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              value={input}
              type="text"
              placeholder="Ask Gemini (Press Enter to send)"
              className="flex-1 bg-transparent rounded-none outline-none p-2 text-xl"
              disabled={loading}
            />

            <div className="flex items-center gap-4">
              <img
                src={assets.gallery_icon}
                alt="Upload image"
                width={24}
                className="cursor-pointer hover:opacity-70 transition-opacity"
              />
              <img
                src={assets.mic_icon}
                alt="Voice input"
                width={24}
                className="cursor-pointer hover:opacity-70 transition-opacity"
              />
              <img
                onClick={() => input.trim() && onSent()}
                src={assets.send_icon}
                alt="Send message"
                width={24}
                className={`cursor-pointer transition-opacity ${
                  input.trim() && !loading
                    ? "hover:opacity-70"
                    : "opacity-50 cursor-not-allowed"
                }`}
              />
            </div>
          </div>

          <p className="text-sm my-3.5 mx-auto text-center font-light">
            Gemini can make mistakes, so double-check it
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
