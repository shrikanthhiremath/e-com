import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import Products from '../components/Products'
import  HeroSlider from '../components/HeroSlider'
import Card from '../components/Card'
import Footer from '../components/Footer'
import Category from './Category'
import TrendingProducts from './TrendingProducts'

export default function Home() {
  return (
    <div>
      
      <HeroSlider/>
      <TrendingProducts/>
      <Category/>
      
      
    </div>
  )
}
