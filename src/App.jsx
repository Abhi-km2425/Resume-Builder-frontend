import { Route, Routes } from 'react-router'
import './App.css'
import LandingPage from './Pages/LandingPage'
import ResumeGenerator from './Pages/ResumeGenerator'
import PageNotFound from './Pages/PageNotFound'
import History from './Pages/History'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Form from './Pages/Form'
import { ToastContainer, toast } from 'react-toastify';

function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/history' element={<History/>}/>
      <Route path='/resumeGenerator' element={<ResumeGenerator/>}/>
      <Route path='/form' element={<Form/>}/>

      <Route path='*' element={<PageNotFound/>}/>  
     
    </Routes>
    <Footer/>
    <ToastContainer position='top-center'/>
    </>
  )
}

export default App
