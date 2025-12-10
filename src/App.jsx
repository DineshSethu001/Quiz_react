import React, { useEffect, useReducer } from 'react'
import { Header, ErrorMessage, Loader, MainComponent,NextButton, Question, StartScreen } from './components'


const initialState = {
  questions: [],
  // 'loading','error','ready','active','finished'
  status: "loading",  
  index: 0,
  answer:null,
  points:0,
}

function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        questions: action.payload,
        status: "ready"
      }


    case "dataFailed":
      return {
        ...state,
        status: "error"
      }
    case "start":
      return {
        ...state,
        status: "active"
      }
    case "newAnswer":
      const question = state.questions.at(state.index);
      return{
        ...state,
        answer:action.payload,
        points:
        action.payload === question.correctOption
        ?state.points + question.points
        :state.points,
      }

    case "nextQuestion":
      return {...state, index:state.index+1,answer:null};

    case "finish":
      return { ...state, status: "finished", answer: null };


    default:
      throw new Error("Unknown action")
  }
}

function App() {
  const [{ questions, status, index, answer, points }, dispatch] = useReducer(reducer, initialState)
  const numQuestions = questions.length;
  const totalPoints = questions.reduce((sum, question) => sum + question.points, 0);
  useEffect(() => {
    fetch("http://localhost:8000/questions")
      .then(res => res.json())
      .then(data => dispatch({ type: "dataReceived", payload: data }))
      .catch(() => dispatch({ type: "dataFailed" }))
  }, [])

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100 flex flex-col items-center justify-center px-4'>
      <Header />

      <MainComponent>

        {status === "loading" && <Loader />}
        {status === "error" && <ErrorMessage />}
        {status === "ready" && <StartScreen numQuestions={numQuestions} dispatch={dispatch} />}
        {status === "active" && (
          <Question
            question={questions[index]}
            dispatch={dispatch}
            answer={answer}
          />
        )}
        {status === "finished" && (
          <div className="text-center text-white space-y-2">
            <h2 className="text-2xl font-semibold">Quiz finished!</h2>
            <p>Your score: {points} / {totalPoints}</p>
          </div>
        )}
      </MainComponent>
      <NextButton
        dispatch={dispatch}
        answer={answer}
        index={index}
        numQuestions={numQuestions}
        status={status}
      />
    </div>
  )
}

export default App
