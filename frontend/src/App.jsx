import React from 'react'
import { Route, Routes } from "react-router"
import HomePage from "./pages/HomePage"
import CreatePage from "./pages/CreatePage"
import VisitorDetailPage from "./pages/VisitorDetailPage.jsx"

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/create" element={<CreatePage />}/>
        <Route path="/visitor/:id" element={<VisitorDetailPage />}/>
      </Routes>
    </div>
  )
}

export default App