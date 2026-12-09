import './App.css'
import Home from './Home'
import { Bounce, ToastContainer } from 'react-toastify'
import { Route, Routes } from 'react-router-dom'
import StudentDetails from './StudentDetails'

function App() {
 
  return (
    <>
  <Routes>
    <Route path="/" element={<Home />} />
        <Route path="/student-details" element={<StudentDetails/>} />
  </Routes>

   <ToastContainer  
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
    </>
  )
}

export default App
