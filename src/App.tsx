
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Layout from './layout/Layout'
import AllProjects from './pages/AllProjects'
import Calculator from './pages/Calculator'

function App() {

  const router = createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route index element={<Home/>}/>
      <Route path="/all" element={<AllProjects/>}/>
      <Route path="/calc" element={<Calculator/>}/>
    </Route>
  ))


  return (
    <main className='bg-violet-200 h-screen p-5'>
    <RouterProvider router={router}/>
    </main>
  )
}

export default App
