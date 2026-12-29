import React from 'react'
import Animated from '../components/Animated'
import { testimonials } from '../data/data'
import { Star, StarIcon } from 'lucide-react'

const TestimonialSection = () => {
    return (
        <section id='testimonials' className='px-auto mt-44'>
            <div className='text-center mb-16'>
                <Animated delay={0.2} >
                    <p className='text-orange-500 uppercase mb-3.5 font-medium '>
                        LOVED BY FOOD LOVERS
                    </p>
                </Animated>

                <Animated >
                    <h2 className='text-4xl md:text-5xl mx-auto text-balance  '>What Our Guests Say</h2>
                </Animated>
            </div>
            {/* {Testimonial grid} */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto'>
                {testimonials.map((item, index) => (
                    <Animated key={index} y={80} delay={index * 0.1} className='border border-slate-200 hover:bg-slate-50/50 rounded-2xl p-6 flex flex-col justify-between text-left'>
                        <div>
                            <div className='flex gap-0.5 mb-4'>
                                {[...Array(item.rating)].map((_, i) => (
                                    <StarIcon key={i} className='size-4 fill-orange-500 text-orange-500' />
                                ))}
                            </div>
                            <p className='text-zinc-600 leading-relaxed mb-6'>
                                "{item.review}"
                            </p>
                            <div className='flex items-center gap-3'>

                                <img src={item.avatar} alt={item.name} className='size-11 rounded-full shrink-0 object-cover' />

                                <div >
                                    <p className='font-medium leading-tight mb-0.5'>{item.name}</p>
                                    <p className='text-zinc-600'>{item.location}</p>
                                </div>
                            </div>
                        </div>
                    </Animated>
                ))}
            </div>
        </section>
    )
}

export default TestimonialSection
