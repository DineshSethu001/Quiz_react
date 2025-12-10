
const Options = ({question,dispatch,answer}) => {
  const hasAnswered = answer!==null
  return (
    <div className="grid gap-3">
      {question.options.map((option,index)=>{
        const isSelected = index === answer;
        const isCorrect = hasAnswered && index === question.correctOption;
        const isWrong = hasAnswered && isSelected && !isCorrect;

        const classes = [
          "w-full text-left px-4 py-3 rounded-xl border transition",
          "bg-slate-700/70 border-slate-600 hover:border-slate-400 hover:-translate-y-0.5",
          isSelected && "ring-2 ring-sky-400",
          isCorrect && "bg-emerald-700/70 border-emerald-500 text-emerald-50",
          isWrong && "bg-rose-700/70 border-rose-500 text-rose-50",
          hasAnswered && "opacity-90 cursor-default"
        ].filter(Boolean).join(" ");

        return(
          <button 
            className={classes}
            key={option}
            disabled={hasAnswered}
            onClick={()=>dispatch({type:"newAnswer",payload:index})}
          >
            {option}
          </button>
        )
      })}
    </div>  )
}

export default Options