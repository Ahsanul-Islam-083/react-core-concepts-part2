import Counter from './Counter'
import './App.css'
import Batsman from './Batsman'

function App() {

  function handleClick() {
    alert('I am clicked!')
  }

  const handleClick3 =()=>{
    alert('clicked 3!')
  } 

  const handleAdd5 = (num)=>{
    const newNum = num+5;
    alert(newNum);
  }

  return (
    <>
      <h1>Vite + React</h1>

      <Batsman></Batsman>

      <Counter></Counter>
    {/* <button onclick="handleClick()">Click Me</button> */}
    <button onClick={handleClick}>Click Me</button>
    <button onClick={function handleClick2(){
      alert('clicked 2!')
    }}>Click Me2</button>
    <button onClick={handleClick3}>Click Me3</button>
    <button onClick={()=>alert('clicked 4!')}>Click Me4</button>
    <button onClick={()=>handleAdd5(7)}>Click Me5</button>
    </>
  )
}

export default App
