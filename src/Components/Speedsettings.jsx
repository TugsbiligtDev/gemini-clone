import { useContext } from "react";
import { Context } from "../../context/Context";

// Add this component to your Main.jsx or create a settings panel
const SpeedSettings = () => {
  const { typingAnimation, setTypingAnimation } = useContext(Context);

  return (
    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg mb-4">
      <span className="text-sm font-medium">Response Speed:</span>
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={typingAnimation}
          onChange={(e) => setTypingAnimation(e.target.checked)}
          className="rounded"
        />
        <span className="text-sm">
          {typingAnimation
            ? "Typing Animation (Slower)"
            : "Instant Display (Fastest)"}
        </span>
      </label>
      <div className="text-xs text-gray-500">
        💡 Turn off animation for instant responses
      </div>
    </div>
  );
};

export default SpeedSettings;
