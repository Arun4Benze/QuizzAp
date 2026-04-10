import { useState } from 'react'
import './App.css'
import Quiz from './components/Quiz'
import QuizResult from './components/QuizResult'
import QuestionAnswer from './components/QuestionAnswer'
import { useSelector } from 'react-redux'

function App() {
const {isQuizStart ,isQuizFinished}=useSelector((state)=>state.quiz)

  return (
    <>
      {!isQuizStart &&  <Quiz/>}
      {isQuizFinished && <QuizResult/>}
      {isQuizStart && !isQuizFinished && <QuestionAnswer/>}
    </>
  )
}

export default App
