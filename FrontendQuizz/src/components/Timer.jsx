import React, { useEffect } from 'react'
import { Clock } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { decrementTimer } from '../redux/quizSlice';

const Timer = ({ timeLeft }) => {

  const dispatch=useDispatch();

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const second = seconds % 60;
    return `${minutes.toString().padStart(2, 0)}:${second.toString().padStart(2, 0)}`

  }

  const timerColor = timeLeft > 120 ? "text-green-700" : timeLeft > 60 ? "text-yellow-700" : "text-red-700"
  console.log(timeLeft);

  useEffect(() => {
    let interval;
    interval = setInterval(() => {
      dispatch(decrementTimer())
    }, 1000);
   return ()=>{
    clearInterval(interval)
   }
  }, [])
  return (
    <div className={`flex items-center gap-1 ${timerColor}`}>
      <Clock />
      <p>{formatTime(timeLeft)}</p>
    </div>
  )
}

export default Timer
