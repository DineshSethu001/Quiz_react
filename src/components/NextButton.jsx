import React from 'react'

function NextButton({ dispatch, answer, index, numQuestions, status }) {
  if (status !== "active" || answer === null) return null;

  const isLastQuestion = index === numQuestions - 1;

  const handleClick = () => {
    if (isLastQuestion) {
      dispatch({ type: "finish" });
    } else {
      dispatch({ type: "nextQuestion" });
    }
  };

  return (
    <button className="btn-primary" onClick={handleClick}>
      {isLastQuestion ? "Finish" : "Next"}
    </button>
  )
}

export default NextButton