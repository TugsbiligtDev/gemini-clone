import { useState, useContext } from "react";
import { assets } from "../../../public/assets/assets";
import { Context } from "../../context/Context";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);
  const [loadingPrompt, setLoadingPrompt] = useState(null); // Track which prompt is loading

  const { onSent, prevPrompt, setRecentPrompt, newChat } = useContext(Context);

  const loadPrompt = async (prompt, index) => {
    try {
      setLoadingPrompt(index); // Show loading state for specific prompt
      setRecentPrompt(prompt);
      await onSent(prompt);
    } catch (error) {
      console.error("Error loading prompt:", error);
    } finally {
      setLoadingPrompt(null); // Clear loading state
    }
  };

  const truncateText = (text, maxLength = 18) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  return (
    <div className="min-h-screen inline-flex flex-col justify-between bg-[#f0f4f9] py-6 px-4 font-outfit">
      <div>
        <img
          src={assets.menu_icon}
          alt="Menu"
          width={20}
          className="block ml-2.5 cursor-pointer hover:opacity-70 transition-opacity"
          onClick={() => setExtended((prev) => !prev)}
        />
        <div
          onClick={() => newChat()}
          className="mt-[50px] inline-flex items-center gap-2.5 py-2.5 px-4 bg-[#e6eaf1] rounded-full text-sm text-gray-500 cursor-pointer hover:bg-[#d1d9e0] transition-colors duration-200"
        >
          <img src={assets.plus_icon} alt="New chat" width={20} />
          {extended ? <p>New chat</p> : null}
        </div>

        {extended && prevPrompt.length > 0 ? (
          <div className="flex flex-col">
            <p className="mt-7 mb-5 text-sm font-medium text-gray-600">
              Recent
            </p>
            <div className="max-h-[300px] overflow-y-auto">
              {prevPrompt.map((item, index) => {
                const isLoading = loadingPrompt === index;
                return (
                  <div
                    onClick={() => !isLoading && loadPrompt(item, index)}
                    key={index}
                    className={`flex items-start gap-2.5 p-2.5 pr-10 rounded-full text-[#282828] cursor-pointer hover:bg-[#e1e6eb] transition-colors duration-200 ${
                      isLoading ? "opacity-50 cursor-wait" : ""
                    }`}
                  >
                    <img
                      src={assets.message_icon}
                      alt="Message"
                      width={20}
                      className={isLoading ? "animate-pulse" : ""}
                    />
                    <p className="text-sm">{truncateText(item)}</p>
                    {isLoading && (
                      <div className="ml-auto">
                        <div className="w-3 h-3 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : extended && prevPrompt.length === 0 ? (
          <div className="mt-7 text-sm text-gray-500 text-center">
            <p>No recent chats</p>
          </div>
        ) : null}
      </div>

      <div className="flex flex-col">
        <div className="flex items-start gap-2.5 p-2.5 pr-10 rounded-full text-[#282828] cursor-pointer hover:bg-[#e1e6eb] transition-colors duration-200 pt-2.5">
          <img src={assets.question_icon} alt="Help" width={20} />
          {extended ? <p>Help</p> : null}
        </div>
        <div className="flex items-start gap-2.5 p-2.5 pr-10 rounded-full text-[#282828] cursor-pointer hover:bg-[#e1e6eb] transition-colors duration-200 pt-2.5">
          <img src={assets.history_icon} alt="Activity" width={20} />
          {extended ? <p>Activity</p> : null}
        </div>
        <div className="flex items-start gap-2.5 p-2.5 pr-10 rounded-full text-[#282828] cursor-pointer hover:bg-[#e1e6eb] transition-colors duration-200 pt-2.5">
          <img src={assets.setting_icon} alt="Settings" width={20} />
          {extended ? <p>Settings</p> : null}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
