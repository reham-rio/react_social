import { RouterProvider } from 'react-router-dom'
import { routes } from './Routing/AppRouting'
import './App.css'


function App() {

  return (
    <div>
      <RouterProvider router={routes} />  
    </div>
  )
}

export default App
