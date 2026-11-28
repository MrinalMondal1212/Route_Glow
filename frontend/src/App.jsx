import { RouterProvider } from 'react-router-dom'
import './App.css'
import Routing from './router/Routing'
import { Toaster } from 'react-hot-toast'
function App() {
 

  return (
    <>
     <Toaster position="top-right" />

      <RouterProvider router={Routing} />
    </>
  )
}

export default App
