import React from 'react'
import Animated from '../components/Animated'
import { Star } from 'lucide-react'


const avatars = [
    "/assets/user-1.jpeg",
    "/assets/user-2.jpeg",
    "/assets/user-3.jpeg",
    "/assets/user-4.jpeg",
]

const HeroSection = () => {
    return (
        <section className="flex flex-col justify-center min-h-screen items-center  bg-[url('/assets/heroBanner.png')] 
    bg-cover bg-center bg-no-repeat pt-16">
            <Animated y={-20} delay={0.2} >
                <p className='text-orange-500 pb-5'>WHERE FLAVOUR MEETS ELEGANCE</p>
            </Animated >

            <Animated className='text-5xl md:text-6xl font-urbanist text-center max-w-2xl font-medium text-balance'>
                <h1>Crafted for unforgetable dining moments</h1>
            </Animated>

            <Animated delay={0.2} >
                <p className='text-zinc-700 text-wrap mt-3 max-w-md text-center'>Experience carefully curated menus, fresh local ingredients
                    and impeccable service in a space made for every celebration.</p>
            </Animated >

            <Animated delay={0.2} className='pt-6' >
                <a href="#booking-process" className='hidden md:block bg-orange-500 hover:bg-orange-600 text-white 
             px-6 py-3 rounded-full transition-all mt-3'>
                    Book a Table
                </a>
            </Animated>

            <Animated delay={0.2} className='flex items-center justify-center md:justify-start mt-9 '>
                <div className='flex -space-x-3.5 pr-3 '>
                    {avatars.map((src, i) => (
                        <img key={i} src={src} alt="guest" className="size-10 border-2 border-slate-50 rounded-full 
                    hover:-translate-y-px translation" />
                    ))}
                </div>
                <div >
                    <div className='flex -space-x-3.5 pr-3 gap-4 items-center'>
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className='size-5 text-orange-500 fill-orange-500' />
                        ))}
                    </div>
                    <p>4.8/5 Rating - 10,000 reviews</p>
                </div>

            </Animated >


        </section>
    )
}

export default HeroSection

