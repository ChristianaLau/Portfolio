import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center justify-center h-screen p-8">
      <div className="text-left mr-8">
        <h1 className="text-6xl">Introducing</h1>
        <h1 className="text-6xl">Christiana Lau</h1>
      </div>

      <img src="/placeholder.png" alt="Business Cat" className="w-64 h-auto" />
    </div>
  );
}

export default App;

