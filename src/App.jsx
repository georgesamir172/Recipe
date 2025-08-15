import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'
import Home from "./Components/Home/Home"
import Meal from "./Components/Meal/Meal"
import { createBrowserRouter , RouterProvider  } from "react-router-dom";
import Layout from './Components/Layout/Layout'

function App() {
  const [count, setCount] = useState(0)

  const router = createBrowserRouter([
    {path: "" , element:<Layout /> , children:[
      {path: "" , element:<Home />},
      {path: "meal/:id" , element:<Meal />},
      {path:"*" , element:<h1 className='text-6xl text-red-500 text-center mt-10'>Sorry , 4 0 4 Not Found</h1>}
    
    ]}
  ]) 

  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App
