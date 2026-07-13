import React, { useState, useEffect } from 'react'
import BannerImg from '../../assets/Banner.jpg' 

const Banner = () => {
  const [timeLeft, setTimeLeft] = useState(4 * 60 * 60); // 4 hours in seconds

  useEffect(() => {
    if (timeLeft <= 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const formatTime = (time) => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;

    return {
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
  };

  const { hours, minutes, seconds } = formatTime(timeLeft);

  return (
    <section 
      className='w-full h-[60vh] mt-1 bg-contain bg-no-repeat bg-center' 
      style={{ backgroundImage: `url(${BannerImg})` }}
    >
      <div className='max-w-[1300px] mx-auto px-12 h-100 flex flex-col justify-center gap-3'>
        <h1 className='text-9xl text-red-600 font-bold uppercase tracking-tight'>Big Sale!</h1>
        <h2 className='text-zinc-800 text-3xl'>Upto 50% Off-Limited Time</h2>
        <div className='text-6xl font-bold text-zinc-800 flex gap-x-3 mt-5'>
          <span className='text-white bg-zinc-800 p-3'>{hours}</span>:
          <span className='text-white bg-zinc-800 p-3'>{minutes}</span>:
          <span className='text-white bg-zinc-800 p-3'>{seconds}</span>
        </div>
     </div>
    </section>
  )
}

export default Banner