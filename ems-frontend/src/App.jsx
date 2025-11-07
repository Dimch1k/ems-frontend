import { useState } from 'react'
import './App.css'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import EmployeeComponent from './components/EmployeeComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import { BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {

  return (
    <>
    <BrowserRouter>
      <HeaderComponent/>
        <Routes>
          <Route path="/" element={
            <div>
              <br/>
              <h2 className='text-center'>Welcome to the Employee Management System
                <br/>
                <br/>
                <button type="button" className="btn btn-outline-dark" onClick={() =>
                window.location.href='/employees'}>View Employees</button>
              </h2>
            </div>
          }></Route>

          <Route path="/employees" element={<ListEmployeeComponent/>}></Route>

          <Route path="/add-employee" element={<EmployeeComponent/>}></Route>

          <Route path="/edit-employee/:id" element={<EmployeeComponent/>}></Route>
        </Routes>
      <FooterComponent/>
    </BrowserRouter>
    </>
  )
}

export default App