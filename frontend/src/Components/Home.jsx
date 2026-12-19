import React from 'react'
import CardHover from './CardHover'
import Offer from './Offer/Offer'

import MainSlider from './MainSlider/MainSlider'
import FeatureList from './FeatureCard/FeatureCard'
import Products from './ProductCard/Products'
import Banner from './Banner/Banner'
import CategoryBanner from './CategoriesBanner/CategoryBanner'
import Testimonal from './Testimonal/Testimonal'
import SareeBudgetSection from './BudgetSection/SareeBudgetSection'
import Footer from './Footer/Footer'

const Home = () => {
  return (
    <>
    <MainSlider />
    <SareeBudgetSection />
    <CategoryBanner />
    <Banner />
    <FeatureList />
    {/* <Products /> */}
    
    <Offer />
   
    
    <Testimonal />
    
    <Footer />
    </>
  )
}

export default Home