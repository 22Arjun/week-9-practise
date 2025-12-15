import React from 'react';
import { useState } from 'react';
import unlock  from './assets/unlock.png'
import lock from './assets/lock.png'
const Practice = () => {
  
  const [count, setCount] = useState(0);
  const [isDisabled, setIsDisabled] = useState(true);
  const toggleButton = () => {
    setIsDisabled(d => !d);
  }

  const addTodo = () => {
    setCount(count + 1);
  }

  return (
    <div style={{fontSize: '28px', fontWeight: '500'}}>{ count }<button onClick={addTodo} style={{margin: '20px', width:'100px', height: '50px', backgroundColor: 'blue', borderRadius: '12px', color: 'white', border: 'none', boxShadow: '-3px -3px 10px rgba(0, 0, 0, 0.31), 3px 3px 10px rgba(0, 0, 0, 0.31)', cursor: 'pointer'}} disabled={isDisabled}>DO NOT TOUCH THIS</button>
    <div>
      <button onClick={toggleButton} style={{width: '140px', height: '41px', borderRadius: '4px', border: 'none', backgroundColor: '#0866ff', color: 'white', fontWeight: 600, cursor: 'pointer', boxShadow: '4px 4px 10px rgba(147, 147, 147, 1)'}}>
        <img width={'20px'}
        src={ isDisabled ? lock : unlock } alt="lock/unlock icon" />
      </button>
    </div>
    </div>
    

  )
}

export default Practice