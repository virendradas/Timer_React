import React,{useContext} from "react";
import { Context } from "./App";

export default function Handle()
{
    const {start, stop} = useContext(Context);

    return(
        <div className="Button">
            <button onClick={start}>Start</button>
            <button onClick={stop}>Stop</button>
        </div>
    )
}