import React from 'react'
import Animated from '../components/Animated'
import { bookingSteps, bookingTestimonial } from '../data/data'
import { Star } from 'lucide-react'

const BookingProcess = () => {
    return (
        <section id='booking-process' className='px-auto mt-44'>
            <div className='max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-25'>
                {/* {Left side} */}
                <div className='flex flex-col text-center md:text-left'>
                    <Animated delay={0.2} >
                        <p className='uppercase text-orange-500 font-medium mb-4'>Table Reservation Process</p>
                    </Animated>
                    <Animated delay={0.2} >
                        <h3 className=' text-4xl md:text-5xl mb-16 '>Reserve your table in three simple steps</h3>
                    </Animated>
                    <Animated className='flex gap-0.5 mb-6 justify-center md:justify-start' >

                        {[...Array(bookingTestimonial.rating)].map((_, i) => (
                            <Star key={i} className='fill-orange-500 text-orange-500 size-4' />
                        ))}
                    </Animated>
                    <Animated delay={0.2} >
                        <p className='text-zinc-600 max-w-xs max-md:mx-auto mb-4'>"{bookingTestimonial.quote}"</p>

                    </Animated>
                    <Animated className='flex items-center justify-center md:justify-start gap-3' >
                        <img className='size-12 rounded-full object-cover' src={bookingTestimonial.authorImg} alt={bookingTestimonial.authorName} />
                        <span className='text-lg'>{bookingTestimonial.authorName}</span>

                    </Animated>

                </div>
                {/* {Right side} */}
                <div className='space-y-10 text-left'>
                    {bookingSteps.map((step, index) => (
                        <Animated key={index} y={150} delay={index * 0.5} className='flexitems-start gap-9'>
                            <span className='text-orange-500 font-medium shrink-0 text-lg'>{step.number}</span>
                            <div className='flex flex-col'>
                                <h3 className='text-xl mb-5'>{step.title}</h3>
                                <p className='text-zinc-600'>{step.description}</p>
                            </div>
                        </Animated>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default BookingProcess
