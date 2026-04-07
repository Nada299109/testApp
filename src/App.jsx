import { useState } from 'react'
import './App.css'
import Button from './Button'
import Resultat from './Resultat'

function App() {
  const [value1, setValue1] = useState(0)
  const [value2, setValue2] = useState(0)
  const [result, setResult] = useState(0)
  const changeValue1 = (val)=>{
   setValue1(val.target.value)
  }
  const changeValue2 = (val) => {
    setValue2(val.target.value)
  }
  const Addition = () => {
    setResult (parseInt(value1) + parseInt(value2))
  }
  const Multiplication = () => {
    setResult(parseInt(value1) * parseInt(value2))
  }
  const Subtraction = () => {
    setResult(parseInt(value1) - parseInt(value2))
  }
  const Division = () => {
    setResult(parseInt(value1) / parseInt(value2))
  }

  return (
    <div className="App">
      <div className='flex'>      
      {/* <Button value={1}></Button>
      <Button value={2}></Button>
      <Button value={"+"}></Button> */}
      
      <input className='bg-gray-200 rounded-xl text-black p-2 m-2' type="text" placeholder='Input 1' onChange = {changeValue1 } valeur = {value1}/>
      <input className='bg-gray-200 rounded-xl text-black p-2 m-2' type="text" placeholder='Input 2' onChange = {changeValue2} valeur = {value2}/>
      <button className='bg-blue-500 rounded-xl text-white p-2 m-2' onClick = {Addition}>+</button>
      <button className='bg-blue-500 rounded-xl text-white p-2 m-2' onClick={Multiplication}>*</button>
      <button className='bg-blue-500 rounded-xl text-white p-2 m-2' onClick = {Subtraction}>-</button>  
      <button className='bg-blue-500 rounded-xl text-white p-2 m-2' onClick={Division}>/</button>
      </div>
      <Resultat result={result}></Resultat>
    


    </div>
  )
}

export default App
