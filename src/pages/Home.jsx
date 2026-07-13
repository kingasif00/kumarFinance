import React from 'react'
import Banner from '../component/home/Banner'
import LoanCatogery from '../component/home/LoanCatogery'
import KeyFeatures from '../component/home/KeyFeatures'
import Faqs from '../component/home/Faqs'

const Home = () => {
  return (
    <>
      <div className='mb-5'>
         <Banner/>
         <LoanCatogery/>
         <KeyFeatures/>
         <Faqs/>
      </div>
    </>
  )
}

export default Home