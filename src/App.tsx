import './App.css'
import { addTen } from './helpers/addTen'
import { useCounterStore } from './model/counterStore'

export default function App() {
  const { counter, increment, decrement } = useCounterStore()
  return (
    <div className='wrapper'>
      <button type='button' onClick={increment}>Increment</button>
      {counter}
      <button type='button' onClick={decrement}>Decrement</button>
      <button type='button' onClick={addTen}>Add 10</button>
    </div>
  )
}

