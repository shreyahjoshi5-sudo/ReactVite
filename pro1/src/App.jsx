import React from 'react'
import Card from './components/card'
import Navbar from './components/navbar'
import Login from './components/login'

const App = () => {
  return (
    <div>
      
      <div className='Navbar'><Navbar /></div>
      <div className='login'>
        <Login />
    
        
        </div>
     
    </div>
  
  )
}

export default App