import './App.css'
import { increment, decrement, reset } from './action'
import store from './store'
import { useState, useEffect } from 'react'

function App() {
  const [count, setCount] = useState(store.getState());

  useEffect(() => {

    const unsubscribe = store.subscribe(() => {
      setCount(store.getState()); // update state when store changes
    });
    return () => unsubscribe(); // cleanup on unmount
  }, []);

  return (
    <>
      <h1>{count.count}</h1>
      <button onClick={() => store.dispatch(increment())}>+</button>
      <button onClick={() => store.dispatch(decrement())}>-</button>
      <button onClick={() => store.dispatch(reset())}>reset</button>
    </>
  )
}

export default App
