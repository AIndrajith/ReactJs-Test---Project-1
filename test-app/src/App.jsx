import React, { useState } from "react";
import Header from "./Components/Header";
import Counter from "./Components/counter";
import './Counter.css';
import Test from "./Components/Test";


function App(){
    const [toggle, updatetoggle] = useState(false);
    return(
        <>
            <div className="main">
                <Header/>
                <Counter/>
            </div>

            {/* <button 
                onClick={()=>{
                    updatetoggle(!toggle);
                }}
            >
                Toggle
            </button>
            {toggle && <Test/>} */}

        </>
    );
}

export default App;