import { useState } from "react"


const Header = () => {
    return (
        <div>
            <h1>give feedback</h1>
        </div>
    )
}


const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>


const Statistics = ({ good, neutral, bad, total, average, positive }) => {
    if (total == 0) {
        return (
            <div>
                <p>no feedback given</p>
            </div>
        )
    }

    return (
        <div>
            <StatisticsLine text={'good'} value={good} />
            <StatisticsLine text={'neutral'} value={neutral} />
            <StatisticsLine text={'bad'} value={bad} />
            <StatisticsLine text={'all'} value={total} />
            <StatisticsLine text={'average'} value={average} />
            <StatisticsLine text={'positive'} value={positive + '%'} />
        </div>
    )
}


const StatisticsLine = ({ text, value }) => {
    return (
        <div>
            <p>{text} {value}</p>
        </div>
    )
}


const App = () => {
    const [good, setGood] = useState(0)
    const [neutral, setNeutral] = useState(0)
    const [bad, setBad] = useState(0)
    const total = good + neutral + bad 
    const average = (good - bad) / total
    const positive = good / total
    const handleGood = () => setGood((oldGood) => oldGood + 1)
    const handleNeutral = () => setNeutral((oldNeutral) => oldNeutral + 1)
    const handleBad = () => setBad((oldBad)=> oldBad + 1)

    return (
        <div>
            <Header />
            <Button onClick={handleGood} text={'good'} />
            <Button onClick={handleNeutral} text={'neutral'} />
            <Button onClick={handleBad} text={'bad'} />
            <Statistics good={good} neutral={neutral} bad={bad} total={total} average={average} positive={positive}/>
        </div>
    )
}

export default App