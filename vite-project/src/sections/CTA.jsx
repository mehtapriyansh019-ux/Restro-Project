import React from 'react'
const floatingDishes = [
  { src: "/assets/dish2.png", alt: "dish1", className: "top-6 left-4 md:top-10 md:left-[6%] lg:left-[10%]" },
  { src: "/assets/dish3.png", alt: "dish2", className: "bottom left-6 md:bottom-10 md:left-[10%] lg:left-[14%]" },
  { src: "/assets/dish5.png", alt: "dish3", className: "top-6 right-4 md:top-10 md:right-[6%] lg:right-[10%]" },
  { src: "/assets/dish4.png", alt: "dish4", className: "bottom-6 right-4 md:bottom-10 md:right-[6%] lg:right-[14%]" },
]
const CTA = () => {
  return (
   <section id='cta' className='relative overflow-hidden bg-orange-500 px-6 flex flex-col justify-center items-center min-h-[400px] md:min-h-[440px] mt-44'>
  <div className='absolute inset-0 z-10 w-full max-w-7xl mx-auto pointer-events-none'>
    {floatingDishes.map((dish) => (
      <img
        key={dish.src}
        src={dish.src}
        alt={dish.alt}
        className={`absolute size-20 md:size-28 lg:size-36 rounded-full object-cover pointer-events-auto transition-all duration-300 hover:scale-105 ${dish.className}`}
      />
    ))}
  </div>
  
</section>
  )
}

export default CTA
