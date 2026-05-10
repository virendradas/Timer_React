import React,{useReducer, createContext, useRef} from "react";
import Handle from "./Handle";

export const Context = createContext();

export default function App()
{

  const intervalRef = useRef();

  function action(state, operation)
  {
    if(operation == "tick")
    {
      return state+1;
    }
    // return state;
  }

  let[data, dispatch] = useReducer(action, 0);

  function start()
  {
    // if(intervalRef.current){
    //   return;
    // }
    intervalRef.current = setInterval(() => {
      dispatch("tick");
    }, 1000)
  }

  function stop()
  {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  return(
    <Context.Provider value={{start, stop}}>

      <div>
        <h1>Timer</h1>
        <p>time : {data}</p>

        <Handle />
      </div>

    </Context.Provider>
  )
}