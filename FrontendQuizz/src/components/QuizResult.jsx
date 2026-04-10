import React from 'react'
import { Clock } from 'lucide-react'
import { Trophy } from 'lucide-react'
import { MirrorRound } from 'lucide-react'
import { BadgeJapaneseYen } from 'lucide-react'
import { RotateCcw } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { takeQuizAgain } from '../redux/quizSlice'



const QuizResult = () => {

    const dispatch=useDispatch()

    const {answers,timeLeft,totalTime,score,questions}=useSelector((state)=>state.quiz);

    const timebalance=totalTime-timeLeft

    const percentage=(score/answers.length * 100).toFixed(2)
    

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60)
        const second = seconds % 60;
        return `${minutes.toString().padStart(2, 0)}:${second.toString().padStart(2, 0)}`
    
      }

      const handleRestartQuiz=()=>{
        dispatch(takeQuizAgain())
      }
    return (
        <>
            <div className='min-h-screen w-full bg-amber-50 rounded-3xl max-w-4xl mx-auto my-5'>

                <div className='flex flex-col justify-between items-center space-y-4'>
                    <div className='w-12 h-12 rounded-full bg-red-300 flex justify-center items-center mt-4'>
                        <Trophy className='text-grey-300' />
                    </div>
                    <div>
                        <p className='text-4xl font-bold text-gray-900'>Quiz completed</p>
                    </div>
                    <div>
                        <p className='text-xl font-bold text-gray800 max-w-md text-center mx-auto'>Performance message!</p>
                    </div>
                    <div className='flex justify-between items-center space-x-10 w-full max-w-3xl '>
                        <div className='flex-1 flex flex-col justify-between items-center bg-amber-200 rounded-xl p-5 max-w-md'>
                            <MirrorRound />
                            <p className='text-xl font-bold text-gray-900'>{`${score}/${answers.length}`}</p>
                            <p className='text-xl font-bold text-gray-900'>Question correct</p>
                        </div>
                        <div className='flex-1 flex flex-col justify-between items-center bg-purple-300 rounded-xl p-5 max-w-md'>
                            <BadgeJapaneseYen />
                            <p className='text-xl font-bold text-gray-900'>{`${percentage}%`}</p>
                            <p className='text-xl font-bold text-gray-900'>Score percentage</p>
                        </div>
                        <div className='flex-1 flex flex-col justify-between items-center bg-green-300 rounded-xl p-5 max-w-md'>
                            <Clock />
                            <p className='text-xl font-bold text-gray-900'>{formatTime(timebalance)}</p>
                            <p className='text-xl font-bold text-gray-900'>Time used</p>
                        </div>
                    </div>
                    <div>
                        <h4 className='text-3xl front-bold text-gray-700'>Question review</h4>
                    </div>
                    <div className='flex flex-col justify-between items-center space-y-3 max-h-52 overflow-y-scroll w-full max-w-3xl'>
                        
                      
                      {answers.map((ans,index)=>{
                        const questionobj=questions.find((qn)=>qn.id===ans.questionId)
                        return(
                            <div key={ans.questionId} className={`border-2 rounded-lg w-full max-w-3xl ${ans.isCorrect ? 'border-green-300 bg-green-200' :'border-red-300 bg-red-200'}`} >
                            <p className='text-md text-gray-800 p-2'>{questionobj.question}</p>
                        </div>
                        )
                      })}
                        

                    </div>


                    <button 
                    onClick={handleRestartQuiz}
                    className='bg-blue-700 text-xl border-0 p-2 rounded-lg max-w-xl flex items-center gap-2 text-white mb-5 outline-0'>
                        <RotateCcw />
                        take quiz again
                    </button>


                </div>

            </div>
        </>
    )
}

export default QuizResult
