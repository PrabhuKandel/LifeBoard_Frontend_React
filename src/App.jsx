import './App.css'
import Layout from './components/Layout'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HabitList from './pages/HabitManagement/HabitList'
import Dashboard from './pages/Dashboard'

function App() {


  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Layout/>}>
      <Route index element={<Dashboard/>}/>
      <Route path='/habit-management' element={<HabitList/>}/>
      </Route>

    </Routes>
    
    
    </BrowserRouter>
  )
}

export default App
