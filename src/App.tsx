//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import UsersPage from './pages/UsersPage';
import { ThemeProvider } from "./components/theme-provider";

export default function App(){
  return (
    <ThemeProvider>
      <div className="h-screen w-screen bg-gray-100 flex">
        <div className='flex-1 max-w-7xl mx-auto p-4 flex flex-col'>
          <UsersPage />
        </div>
      </div>
    </ThemeProvider>
  ) 
}

