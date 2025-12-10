function CounterReducer(state, action){
    switch(action.type){
        case "INCREMENT":
            return {count:state.count+1}
        case "DECREMENT":
            return {count:state.count-1}
        case "RESET":
            return {count:0}
        case  "SET_VALUE":
            return {count:action.payload}
        default:
            return state;


    }
    
}

export default CounterReducer;