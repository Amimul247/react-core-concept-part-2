import {useState} from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0)

    const handleSingle = () => {
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }

    const handleFour = () => {
        const updatedRuns = runs + 4;
        setRuns(updatedRuns);
    }

    const handleSix = () => {
        const updateSix = runs + 6;
        setRuns(updateSix);
    }

    return(
        <div>
            <h2>Player: Bangla Batsman</h2>
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>singles</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}