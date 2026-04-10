import React from 'react'
import Progress from './Progress'
import Timer from './Timer'
import Question from './Question'
import { useSelector } from 'react-redux' 

const QuestionAnswer = () => {
    const {questions,currentQuestionIndex,timeLeft,answers}=useSelector((state)=>state.quiz);
    const percentage=currentQuestionIndex/questions.length * 100
    return (
        <>
            <div className='max-w-4xl mx-auto min-h-20 bg-amber-100 rounded-lg flex items-center justify-between px-8 space-x-3'>
                <div className='flex-1'>
                    <div className='flex justify-between items-center'>
                        <p className='text-xl text-gray-800'>Question {currentQuestionIndex+1} of {questions.length}</p>
                        <p className='text-xl text-gray-800'>{percentage}%</p>
                    </div>
                    <Progress percentage={percentage} />
                </div>
                <div className='shrink-0 flex justify-end'>
                    <Timer timeLeft={timeLeft}/>
                </div>
            </div>
            <div className='mt-6'>

            <Question questions={questions} currentQuestionIndex={currentQuestionIndex} answers={answers}/>
            </div>

        </>
    )
}

export default QuestionAnswer
