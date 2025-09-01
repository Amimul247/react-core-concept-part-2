import { Suspense, useState } from 'react';
import reactLogo from './assets/react.svg';
import Counter from './counter';
import Batsman from './batsman';
import Users from './user';
import './App.css'
import Friends from './friends';


const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())
const fetchFriends = async() =>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
}

function App() {

  const friendsPromise = fetchFriends();

  const [count, setCount] = useState(0)
  function handleClick(){
    alert('i amake ghuta mario na')
  }


  const handleClick3 = () => {
    alert('abar ghutay')
  }

  const handleAdd5 = (num) =>{
    const newNum = num + 5;
    alert(newNum);
  }

  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>

      <Suspense fallback={<h3>Loading...</h3>}>
             <Users fetchUsers ={fetchUsers}> </Users>
      </Suspense>
      <Suspense fallback={<h3>Loading hocche...</h3>}>
             <Friends friendsPromise ={friendsPromise}> </Friends>
      </Suspense>
      <Counter></Counter>
      <Batsman></Batsman>

  {/* jodi javascript kortam */}
      {/* <button onclick="handleClick()">Click Me</button> */}

      <button onClick={handleClick}>Click Me</button>

      {/* another way */}
      <button onClick={function handleClick2(){
        alert('kotha gaye lage na khali ghutao')
      }}>Click Me</button>



      {/* arrow function */}
      <button onClick={handleClick3}>Click me</button>

      {/* Arrow function on in line */}
      <button onClick={() => alert('iss re khali ghutay')}>click Me</button>

      <button onClick={() => alert(handleAdd5(7))}>Click Me</button>
      <button onClick={() => handleAdd5(123)}>Click Me</button>
    </>
  )
}

export default App



