import { useState } from "react"

const Header = () => {
    return (
        <div>
            <h1>give feedback</h1>
        </div>
    )
}


const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>


const Statistics = ({ good, neutral, bad}) => {
    return (
        <div>
            <p>good {good}</p>
            <p>neutral {neutral}</p>
            <p>bad {bad}</p>
        </div>
    )
}


const App = () => {
    const [good, setGood] = useState(0)
    const [neutral, setNeutral] = useState(0)
    const [bad, setBad] = useState(0)
    const handleGood = () => setGood((oldGood) => oldGood + 1)
    const handleNeutral = () => setNeutral((oldNeutral) => oldNeutral + 1)
    const handleBad = () => setBad((oldBad)=> oldBad + 1)
    
    return (
        <div>
            <Header />
            <Button onClick={handleGood} text={'good'} />
            <Button onClick={handleNeutral} text={'neutral'} />
            <Button onClick={handleBad} text={'bad'} />
            <Statistics good={good} neutral={neutral} bad={bad}/>
        </div>
    )
}

export default App