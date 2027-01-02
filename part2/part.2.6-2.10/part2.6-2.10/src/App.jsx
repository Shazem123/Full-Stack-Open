import { useState } from 'react'
import { Numbers } from './components/Numbers'

const App = () => {
  const [persons, setPersons] = useState([
  ]) 
  const [newName, setNewName] = useState('')
  const addPerson = (e) => {
    //TODO: prevent user from adding duplicates
    e.preventDefault()
    const personObject = {
      name: newName,
    }
    
    setPersons(persons.concat(personObject))
    setNewName('')
  }
  const handleNameChange = (e) => {
    setNewName(e.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addPerson}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {persons.map((p) => (
        <Numbers key={p.name} persons={p} />
      ))}
    </div>
  )
}

export default App