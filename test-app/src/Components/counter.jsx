import React, { useEffect, useState } from "react";
import '../Counter.css';

function Counter() {

    let count = 0;

    useEffect(()=> {
        window.alert('I am clicked');
    })

    const [currentState, updateState] = useState(count);

    const handleclick = () => {
        updateState(currentState + 1);
    };

    return(
        <>
            <div className="counter-parent">
                <div className="main-div">
                    <h3>Counter</h3>
                    <button onClick={handleclick}>{currentState}</button>
                </div>
            </div>
        </>
    )
}

export default Counter;