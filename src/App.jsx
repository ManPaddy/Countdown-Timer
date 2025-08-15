// clock css
import '@leenguyen/react-flip-clock-countdown/dist/index.css';
import './styles.css';

import React, { useEffect, useState } from 'react';

import FlipClockCountdown from '@leenguyen/react-flip-clock-countdown';
import Logo from '../src/assets/trashlogo4.png';
import VideoBg from '../src/assets/video.mp4';

const App = () => {
  const [targetDate, setTargetDate] = useState(null);

  useEffect(() => {
    const storedDate = localStorage.getItem('countdownEnd');
    if (storedDate) {
      setTargetDate(parseInt(storedDate, 10));
    } else {
      const newDate = Date.now() + 1150 * 3600 * 1000 + 5000; // same as before
      localStorage.setItem('countdownEnd', newDate.toString());
      setTargetDate(newDate);
    }
  }, []);

  if (!targetDate) return null; // Wait until we know the target date

  return (
    <section className="page">
      <div className="overlay"></div>
      <div className="logo">
        <img src={Logo} alt="" />
      </div>
      <video src={VideoBg} autoPlay loop muted></video>
      <div className="page__content">
        <h1>Launching Soon</h1>
        <h3>Get ready to have an experience with Trashpays marketplace</h3>
        <div className="flip-clock">
          <FlipClockCountdown to={targetDate} />
        </div>
      </div>
    </section>
  );
};

export default App;
