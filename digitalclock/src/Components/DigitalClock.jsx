/// Clock.jsx

// Import React hooks
// useState → to store current time
// useEffect → to run side effects (like timers)
import { useState, useEffect } from "react";

// Component name must start with CAPITAL letter
// Otherwise React thinks it's a normal HTML tag
const DigitalClock = () => {

  // Create state variable 'time'
  // Initial value = current date & time
  const [time, setTime] = useState(new Date());

  // useEffect runs after component mounts
  // Empty dependency array [] → runs only once
  useEffect(() => {

    // setInterval runs every 1000 milliseconds (1 second)
    const timer = setInterval(() => {

      // Update state with new current time
      // This triggers re-render every second
      setTime(new Date());

    }, 1000);

    // Cleanup function
    // Runs when component unmounts
    // Prevents memory leaks
    return () => clearInterval(timer);

  }, []);


  // Get current hour in 24-hour format (0–23)
  const rawHours = time.getHours();

  // Convert 24-hour format to 12-hour format
  // % 12 converts:
  // 13 → 1
  // 0 → 0 (midnight case)
  // || 12 ensures 0 becomes 12
  // padStart ensures always 2 digits (01, 02...)
  const hours = String(rawHours % 12 || 12).padStart(2, "0");

  // Ensure minutes always show 2 digits
  const minutes = String(time.getMinutes()).padStart(2, "0");

  // Ensure seconds always show 2 digits
  const seconds = String(time.getSeconds()).padStart(2, "0");

  // Determine AM or PM
  const ampm = rawHours >= 12 ? "PM" : "AM";


  // Return JSX (UI)
  return (
    <h1>
      {hours}:{minutes}:{seconds} {ampm}
    </h1>
  );
};

// Export component
export default DigitalClock;