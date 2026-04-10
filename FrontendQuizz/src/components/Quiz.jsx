import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setQuiz, startQuiz } from '../redux/quizSlice';
import { sampleQuestions } from '../data/Data.js'
import { BookOpen } from 'lucide-react'
import { Clock } from 'lucide-react'
import { Trophy } from 'lucide-react'
import { ArrowRightFromLine } from 'lucide-react'

const Quiz = () => {
    const { questions, timeLeft } = useSelector((state) => state.quiz);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setQuiz(sampleQuestions))
    }, [dispatch]);
    console.log("All Questions:", questions);

    const formatTime = () => {
        const minutes=Math.floor(timeLeft/60);
        const seconds=timeLeft%60;
        return `${minutes.toString().padStart(2,0)}:${seconds.toString().padStart(2,0)}`

    }

    const handleStart=()=>{
        dispatch(startQuiz())
    }
    return (
        <>
            <div className='min-h-screen bg-amber-50 rounded-3xl max-w-4xl mx-auto my-5'>

                <div className='flex flex-col justify-between items-center space-y-4'>
                    <div className='w-12 h-12 rounded-full bg-purple-100 flex justify-center items-center mt-4'>
                        <BookOpen className='text-blue-500' />
                    </div>
                    <div>
                        <p className='text-4xl font-bold text-gray-900'>React knowlege quiz</p>
                    </div>
                    <div>
                        <p className='text-md text-gray-500 max-w-md text-center mx-auto'>Test your react knowledge with the help of this quiz app by answering the following questions</p>
                    </div>
                    <div className='flex justify-between items-center space-x-10 '>
                        <div className='flex flex-col justify-between items-center bg-amber-200 rounded-xl p-5 max-w-md'>
                            <BookOpen />
                            <p className='text-xl font-bold text-gray-900'>{questions.length}</p>
                            <p className='text-xl font-bold text-gray-900'>Question</p>
                        </div>
                        <div className='flex flex-col justify-between items-center bg-purple-300 rounded-xl p-5 max-w-md'>
                            <Clock />
                            <p className='text-xl font-bold text-gray-900'>{formatTime()}</p>
                            <p className='text-xl font-bold text-gray-900'>Minutes</p>
                        </div>
                        <div className='flex flex-col justify-between items-center bg-green-300 rounded-xl p-5 max-w-md'>
                            <Trophy />
                            <p className='text-xl font-bold text-gray-900'>100%</p>
                            <p className='text-xl font-bold text-gray-900'>Max score</p>
                        </div>
                    </div>
                    <div>
                        <h4 className='text-3xl front-bold text-gray-700'>Quiz rules</h4>
                    </div>
                    <div>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-200 text-black font-bold">
                                    1
                                </span>
                                <p>Read each question carefully before selecting an answer.</p>
                            </li>

                            <li className="flex items-start gap-3">
                                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-200 text-black font-bold">
                                    2
                                </span>
                                <p>Only one option is correct for each question.</p>
                            </li>

                            <li className="flex items-start gap-3">
                                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-200 text-black font-bold">
                                    3
                                </span>
                                <p>You cannot change the answer after moving to next question.</p>
                            </li>

                            <li className="flex items-start gap-3">
                                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-200 text-black font-bold">
                                    4
                                </span>
                                <p>Complete the quiz within the given time.</p>
                            </li>
                        </ul>
                    </div>

                    <button className='bg-blue-700 text-xl border-0 p-2 rounded-lg max-w-xl flex items-center gap-2 text-white mb-5'
                    onClick={handleStart}
                    >
                        <ArrowRightFromLine />
                        start quiz
                    </button>


                </div>

            </div>
        </>

    )
}

export default Quiz
