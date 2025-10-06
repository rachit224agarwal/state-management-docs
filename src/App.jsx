import React from 'react'
import './App.css'
import { RecoilRoot, useRecoilValue, useSetRecoilState } from 'recoil'
import { counterAtom, isEven } from './store/atoms/Counter'

function App() {


  return (
    <>
    <RecoilRoot>
      <Counter/>
    </RecoilRoot>
    </>
  )
}

export default App

function Counter() {
  return (
    <div>
      <CurrentCounter/>
      <Increase/>
      <Decrease/>
      <Even/>
    </div>
  )
}

function CurrentCounter() {
  const count = useRecoilValue(counterAtom)
  return (
    <div>
      {count}
    </div>
  )
}


function Decrease() {
  const setCount = useSetRecoilState(counterAtom)
  function decrease() {
    setCount(c => c - 1);
  }
  return (
    <div>
      <button onClick={decrease}>Decrease</button>
    </div>
  )
}


function Increase() {
  const setCount = useSetRecoilState(counterAtom)
  function increase() {
    setCount(c => c + 2);
  }
  return (
    <div>
      <button onClick={increase}>Increase</button>
    </div>
  )
}


function Even() {
const Even = useRecoilValue(isEven);


   return <div>
    { Even ? "Even" : "Odd" }
   </div>
}
