import { useState } from "react";

function WelcomeTask() {
  const [isVisible, setIsVisible] = useState(false);

  function toggleVisibility() {
    setIsVisible(!isVisible);
  }

  return (
    <div>
      <h2>Task 1 - Conditional Rendering</h2>

      <button onClick={toggleVisibility}>
        Toggle Message
      </button>

      {isVisible === true ? (
        <p>Hello! This text is conditionally rendered.</p>
      ) : (
        <p>Hidden – click the button to show.</p>
      )}
    </div>
  );
}

export default WelcomeTask;