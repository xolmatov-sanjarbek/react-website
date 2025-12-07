import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import VideoExample from '@/components/VideoExample'
import React from 'react'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <VideoExample/>
    </div>
  )
}

export default Home