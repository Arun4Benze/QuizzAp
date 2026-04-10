import React from 'react'
import { useDispatch } from 'react-redux';
import { chooseAnswer,nextQuestion, previousQuestion } from '../redux/quizSlice';

const Question = ({ questions, currentQuestionIndex, answers }) => {

    const dispatch = useDispatch();
    if (!questions.length) return <p>Loading...</p>;

    const currentQn = questions[currentQuestionIndex].question;
    console.log(answers);


    const handleCorrectAnswer = (selected) => {
        dispatch(chooseAnswer(selected))

    }

    const handleNextQuestion = () => {
        dispatch(nextQuestion())
    }

    const handlePreviousQuestion=()=>{
        dispatch(previousQuestion())
    }

    const isLastQuestion = currentQuestionIndex === questions.length - 1;
    const selected = answers.find((ans) => ans.questionId === questions[currentQuestionIndex].id)
    return (
        <div className='max-w-4xl mx-auto max-h-screen bg-amber-100 rounded-lg flex flex-col items-start justify-between p-5'>
            <h4 className='text-2xl font-bold text-gray-700'>{currentQn}</h4>
            <div className='flex flex-col items-start justify-between gap-2 w-full'>
                {questions[currentQuestionIndex].options.map((option, index) => {
                    const isSelected = selected?.selectedOption === index;
                    const isCorrect = selected?.correctAnswer === index;
                    return (
                        <div key={index} className={`border-2 rounded-lg w-full 
                        ${selected ?
                                isCorrect ? 'border-green-400 p-3 bg-green-200' :
                                    isSelected ? 'border-red-400 p-3 bg-red-200' :
                                        'border-gray-400 p-3 bg-gray-200'
                                : 'border-gray-400 p-3 bg-gray-200'}
                        `}
                            onClick={() => handleCorrectAnswer(index)}
                        >
                            <p className='text-md text-gray-500'>{option}</p>
                        </div>)
                })}
                {selected && <><div>
                    <p className='text-md text-gray-600'>Explaination</p>
                </div>
                    <div className='bg-linear-to-br from-teal-200 to-teal-600 min-h-20 w-full px-4 py-2'>
                        <p className='text-md text-gray-600'>{questions[currentQuestionIndex].explanation}</p>
                    </div> </>}

                <div className='flex justify-between items-center my-2 w-full'>
                    <button
                    onClick={handlePreviousQuestion}
                    className='bg-white p-2 rounded-md min-w-25'>Previous</button>
                    <button 
                    onClick={handleNextQuestion}
                    disabled={!selected}
                    className='bg-white p-2 rounded-md min-w-25'>{isLastQuestion ? 'Finish' :'Next'}</button>
                </div>


            </div>
        </div>
    )
}

export default Question
