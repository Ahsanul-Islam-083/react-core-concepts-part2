import Counter from './Counter'
import './App.css'
import Batsman from './Batsman'
import Users from './Users'
import { Suspense } from 'react'
import Friends from './Friends'
import Posts from './Posts'
import Players from './Players'
import Todos from './Todos'


// const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
//   .then(res => res.json())

// const fetchFriends = async() =>{
//   const res = await fetch('https://jsonplaceholder.typicode.com/users');
//   return res.json();
// }

// const fetchPosts = async() =>{
//   const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//   return res.json();
// }

// const fetchTodos =async()=>{
//   const res = await fetch("https://jsonplaceholder.typicode.com/todos")
//   return res.json();
// }

function App() {


  // const friendsPromise = fetchFriends();
  // const postPromise = fetchPosts();
  // const todoPromise = fetchTodos();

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

      {/* <Suspense fallback={<h4>ToDo List is coming..</h4>}>
    <Todos todoPromise={todoPromise}></Todos>
      </Suspense> */}

      {/* <Suspense fallback={<h4>Posts are coming...</h4>}>
        <Posts postPromise={postPromise}></Posts>
      </Suspense> */}

      {/* <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense> */}

      {/* <Suspense fallback={<h3>Friends are commin for treat..</h3>}>
          <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense> */}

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
