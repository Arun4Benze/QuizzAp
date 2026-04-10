import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    questions: [],
    currentQuestionIndex: 0,
    isQuizStart: false,
    selectedOption: null,
    score: 0,
    isQuizFinished: false,
    timeLeft: 300,
    totalTime: 300,
    answers: []

}

const quizSlice = createSlice({
    name: "quiz",
    initialState,
    reducers: {
        setQuiz: (state, action) => {
            state.questions = action.payload;
        },
        startQuiz: (state) => {
            // state.questions=questions
            state.currentQuestionIndex = 0
            state.isQuizStart = true
            // state.score=score
            state.isQuizFinished = false
            state.timeLeft = 300

        },
        decrementTimer: (state) => {
            if (state.timeLeft > 0) {
                state.timeLeft -= 1
            }
            else if (state.timeLeft === 0) {
                state.isQuizFinished = true;
            }
        },
        chooseAnswer: (state, action) => {
            const selectedOption = action.payload;
            state.selectedOption = selectedOption;
            const correctAnswer = state.questions[state.currentQuestionIndex].correctAnswer
            const isCorrect = selectedOption === correctAnswer
            if (isCorrect) {
                state.score += 1
            }
            const answer = {
                questionId: state.questions[state.currentQuestionIndex].id,
                selectedOption,
                correctAnswer,
                isCorrect
            }
            state.answers.push(answer)

        },
        nextQuestion: (state) => {
            if (state.currentQuestionIndex < state.questions.length - 1) {
                state.currentQuestionIndex += 1
            }
            else {
                state.isQuizFinished = true
            }
        },

        previousQuestion: (state) => {
            if (state.currentQuestionIndex > 0) {
                state.currentQuestionIndex -= 1
                state.selectedOption = null
            }
        },

        takeQuizAgain: (state) => {

            state.currentQuestionIndex = 0
            state.isQuizStart = false
            state.score = 0
            state.isQuizFinished = false
            state.timeLeft = 300
            state.answers = []
        }

    }

});

export default quizSlice.reducer;
export const { setQuiz, startQuiz, decrementTimer, chooseAnswer, nextQuestion, takeQuizAgain, previousQuestion } = quizSlice.actions;