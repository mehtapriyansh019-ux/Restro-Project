import React, { useEffect } from 'react'
import { navLinks } from '../data/data'
import { MenuIcon } from 'lucide-react'
import { useState } from 'react'
import { XIcon } from 'lucide-react'


const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false)
    const [Scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])
    return (
        <>
            <nav className={`fixed top-0 z-0 px-4 w-full transition-all duration-300 ${Scrolled ? 'bg-white/70 backdrop-blur-md' : 'bg-transparent'}`}>
                <div className='flex items-center justify-between  py-4 mx-auto px-24 max-w-7xl'>
                    <a href="/">
                        <img src="/assets/logo.svg" alt="Logo" />
                    </a>
                    {/* {DESKTOP NAVIGATION LINKS} */}
                    <div className='hidden md:flex items-center gap-10 '>
                        {navLinks.map((link) => (
                            <a key={link.name} href={link.href} className='hover:text-zinc-600'>
                                {link.name}
                            </a>
                        ))}
                    </div>
                    <a href="#booking-process" className='hidden md:block bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full transition-all'>
                        Book a Table
                    </a>

                    <button className='md:hidden bg-zinc-800 text-white p-2 rounded-md aspect-square' onClick={() => setIsOpen(true)}>
                        <MenuIcon />
                    </button>
                </div>
            </nav>

            {/* {{mobile navigation bar}} */}
            <div className={`fixed top-0 left-0 w-full h-screen bg-white z-50 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className='flex flex-col items-center space gap-5 y-6 font-medium'>
                    {navLinks.map((link) => (
                        <a onClick={() => setIsOpen(false)} key={link.name} href={link.href} className='text-2xl text-zinc-800 hover:text-orange-600 transition'>
                            {link.name}
                        </a>
                    ))}

                    <button onClick={() => setIsOpen(false)} className='text-white bg-black hover:text-zinc-600 transition' >
                        <XIcon />
                    </button>
                </div>
            </div>

        </>
    )
}

export default Navbar
