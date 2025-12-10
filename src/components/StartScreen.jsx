import React from 'react'

const StartScreen = ({ numQuestions,dispatch }) => {
    return (
        <div className='flex flex-col items-center'>
            <h2>Welcome to the React Quiz!</h2>
            <h3>{numQuestions} question to test your React Mastery</h3>
            <button
              className='btn-primary mt-6'
              onClick={()=>dispatch({type:"start"})}
            >
              Let's Start
            </button>
        </div>
    )
}

export default StartScreen

