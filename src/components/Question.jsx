import Options from "./Options"
const Question = ({question, dispatch, answer}) => {
  return (
    <div className=''>
        <h4 className="text-xl font-semibold mb-4">{question.question}</h4>
        <Options question={question} dispatch={dispatch} answer={answer}/>
    </div>
  )
}

export default Question