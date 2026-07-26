import { useState, useEffect } from "react";
import FinishedScren from "./FinishedScren.jsx";
import "../style/Countdown.css";

const Countdown = () => {
  const [targetDate, setTargetDate] = useState("0-0-0");
  const [eventName, setEventName] = useState("");

  const formatTime = (number) => {
    if (number < 10) {
      return "0" + number;
    } else {
      return number;
    }
  };

  const calculateTimeLeft = () => {
    if (targetDate === "0-0-0" || targetDate === "") {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    const now = new Date();
    const difference = new Date(targetDate) - now;
    if (difference < 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => {
      clearInterval(timer);
      console.log("Timer stopped!");
    };
  }, [targetDate]);

  return (
    <>
    <div className="countdown-container">
      <h2 className="timerHead">{eventName || "Your Event"}</h2>
      
      <input
        className="event-input"
        type="text"
        placeholder="Event Name"
        value={eventName}
        onChange={(e) => {
          setEventName(e.target.value);
        }}
      />
      
      <p className="date-label">Select Your Date</p>
      
      <input
        className="date-input"
        type="date"
        value={targetDate === "0-0-0" ? "" : targetDate}
        onChange={(e) => {
          setTargetDate(e.target.value);
        }}
      />
      
      <p className="selected-date-text">Selected Date: {targetDate}</p>
      
      <div className="how-much-time">
        <div className="time-days">{formatTime(timeLeft.days)} Days</div>
        <div className="time-hours">{formatTime(timeLeft.hours)} Hours</div>
        <div className="time-minutes">
          {formatTime(timeLeft.minutes)} Minutes{" "}
        </div>
        <div className="time-seconds">
          {formatTime(timeLeft.seconds)} Seconds
        </div>
      </div>
      
    
    </div>
      {timeLeft.days === 0 &&
        timeLeft.hours === 0 &&
        timeLeft.minutes === 0 &&
        timeLeft.seconds === 0 &&
        targetDate !== "0-0-0" && (
          <FinishedScren 
            eventName={eventName} 
            onReset={() => setTargetDate("0-0-0")} 
          />
        )}
    </>
  );
};


export default Countdown;
