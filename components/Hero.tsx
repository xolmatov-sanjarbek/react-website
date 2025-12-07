import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Hero = () => {
  return (
    <div className='min-h-6xl bg-[#23272F] flex flex-col justify-center items-center my-30'>
            <Image src="/logo.png" alt="React Logo" width={124} height={124} />
            <h1 className='text-5xl my-3'>React</h1>
            <h2 className='text-3xl'>The library for web and native user interfaces</h2>
            <div className='mt-5 space-x-2'>
                <button className='bg-[#58C4DC] py-3 px-6 rounded-full text-gray-800 font-bold'>
                    <Link href="/learn">Learn React</Link>
                </button>
                <button className='bg-transparent border py-3 px-6 rounded-full text-gray-100 font-bold hover:bg-[#252932]'>
                    <Link href="/reference">API Reference</Link>
                </button>
            </div>
    </div>
  )
}

export default Hero