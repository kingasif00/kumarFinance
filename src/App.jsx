import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
import Navbaar from './component/Navbaar'
import Enquiryform from './pages/Enquiryform'
import Footer from './component/Footer'
import HomeLoan from './loanCatogeryPages/HomeLoan'
import BuisnessLoan from './loanCatogeryPages/BuisnessLoan'
import PersonalLoan from './loanCatogeryPages/PersonalLoan'
import VehicleLoan from './loanCatogeryPages/VehicleLoan'
import AgriLoan from './loanCatogeryPages/AgriLoan'
import MedicalLoan from './loanCatogeryPages/MedicalLoan'
import BackToTop from './pages/BackToTop'


const App = () => {
  return (
    <BrowserRouter>
    <Navbaar/>
        <div className='pt-20'>
          <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/about' element={<About/>}></Route>
            <Route path='/service' element={<Service/>}></Route>
            <Route path='/contact' element={<Contact/>}></Route>
            <Route path='/enquiryform' element={<Enquiryform/>}></Route>
            <Route path='/loan/homeLoan' element={<HomeLoan/>}></Route>
            <Route path='/loan/buisnessLoan' element={<BuisnessLoan/>}></Route>
            <Route path='/loan/personalLoan' element={<PersonalLoan/>}></Route>
            <Route path='/loan/vehicleLoan' element={<VehicleLoan/>}></Route>
            <Route path='/loan/agriLoan' element={<AgriLoan/>}></Route>
            <Route path='/loan/medicalLoan' element={<MedicalLoan/>}></Route>
          </Routes>
        </div>
        <Footer/>
        <BackToTop/>
    </BrowserRouter>
  )
}

export default App