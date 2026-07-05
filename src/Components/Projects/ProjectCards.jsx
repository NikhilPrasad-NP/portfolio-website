import React from 'react'
// 'flex justify-between text-white gap-6 pt-10'
const ProjectCards = ({ title, tech, description, image, github, live, index }) => {
  return (
    <div className={`flex  ${index % 2 !== 0 ? "flex-col md:flex-row-reverse" : "flex-col md:flex-row"
      } justify-between items-center text-white gap-10 md:gap-6 py-10`}>
      <div className='text-white w-full md:w-[50%] flex flex-col gap-5'>
        <h1 className='font-semibold text-3xl md:text-4xl pb-8'>{title}</h1>
        <div className='w-full md:w-[40%] md:hidden'><img className='w-full rounded-2xl shadow-lg object-cover' src={image} alt={`${title} screenshot`} /></div>
        <div className='flex flex-wrap gap-2'>
          {tech.map((item, idx) => {
            return (<span key={idx} className='bg-[#202E37] rounded-full px-3 py-2 md:px-5 md:py-3 text-sm md:text-2xl'>{item}</span>)
          })}
        </div>
        <p className='text-lg md:text-2xl leading-relaxed text-[#fff5e9ac] pb-5'>{description}</p>
        <div className='flex justify-center md:justify-start gap-3 md:gap-5 text-lg md:text-3xl mt-2'>
          <a href={github} target="_blank" rel="noopener noreferrer"><button className='bg-[#FFF5E9] text-black px-4 py-2 md:px-5 md:py-3 rounded-lg hover:bg-[#dacdbc]
          transition-all duration-200'>github</button></a>
          <a href={live} target="_blank" rel="noopener noreferrer"><button className='border-[#FFF5E9] border-2 px-4 py-2 md:px-5 md:py-3 rounded-lg hover:border-[#dacdbc]
transition-all duration-200'>live project</button></a>
        </div>
      </div>
      <div className='w-full md:w-[40%] hidden md:block'><img className='w-full rounded-2xl shadow-lg object-cover' src={image} alt={`${title} screenshot`} /></div>
    </div>
  )
}

export default ProjectCards
