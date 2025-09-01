import {useState} from "react"

export default function Counter(){
    const [count, setCount] = useState(0);

    const handleAdd = () => {
        const newCount = count + 1;
        setCount(newCount);
    }
    

    const CounterStyle = {
        border: '4px solid green'
        //   borderRadius: 20px;
    }
    return(
        <div style={CounterStyle} className="cards">
            <h3>Count: {count}</h3>
            <button onClick={handleAdd}>Add:</button>
        </div>
    )
}