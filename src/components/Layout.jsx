import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import HabitList from '../pages/HabitManagement/HabitList'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className='h-screen flex  '>
      <Sidebar/>
        <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 bg-gray-100 p-6 overflow-auto mb-3 mr-3 rounded-3xl">

          <Outlet/>
        </main>
      </div>
    </div>
  )
}

export default Layout
