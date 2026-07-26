# Event Countdown ⏳

A modern, sleek, and interactive countdown timer built with React. This application allows users to set a custom event name and a target date, displaying a real-time countdown of the remaining days, hours, minutes, and seconds.

## ✨ Features

- **Real-Time Tracking:** Accurate countdown calculation updated every second.
- **Modern UI/UX:** Features a beautiful dark theme with a "Glassmorphism" design, including frosted glass effects (`backdrop-filter`) and vibrant turquoise accents.
- **Custom Events:** Users can name their own events and pick any future date.
- **Native Dark Calendar:** Utilizes `color-scheme: dark` for a seamless UI integration with the browser's native date picker.
- **Completion Modal:** A customized pop-up modal appears perfectly centered on the screen the moment the countdown reaches zero.
- **Fully Responsive:** Looks great and functions perfectly on both desktop and mobile devices.

## 🛠️ Technologies Used

- **React (JSX):** Component-based UI architecture.
- **React Hooks:** `useState` for state management and `useEffect` for handling the timer lifecycle.
- **CSS3:** Advanced styling including Flexbox, linear gradients, and CSS animations.

## 🚀 How to Run Locally

If you want to run this project on your own machine, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/event-countdown.git](https://github.com/your-username/event-countdown.git)

   Navigate into the directory and start:

Bash
cd event-countdown
npm install
npm run dev
📁 Project Structure
Countdown.jsx - The main component handling the logic, inputs, and timer display.

FinishedScren.jsx - The modal component that renders when the timer hits zero.

Countdown.css - Contains all the custom styling, glassmorphism effects, and layout rules.

💡 What I Learned
During this project, I gained hands-on experience with:

Managing complex state and time calculations in React.

Fixing position: fixed and backdrop-filter layout conflicts.

Styling modern UI elements without relying on external component libraries.