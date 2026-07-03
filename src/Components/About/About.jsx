import React from 'react'
import resume from "../../assets/resume.pdf/NIKHIL_PRASAD_Resume.pdf";

const About = () => {

  return (
    <section className='flex justify-center scroll-mt-24' id='about'>
      <div className='flex flex-col md:flex-row justify-between items-center w-[90%] lg:w-[80%] py-10 gap-10 md:gap-16'>
        <div className='hidden md:block w-[30%]'><img className='w-full rounded-3xl object-cover' src="https://i.pinimg.com/736x/18/9d/64/189d649b4168907d058586e458e43ea6.jpg" alt="" /></div>
        <div className='text-white w-full md:w-[55%] flex flex-col gap-5 text-center md:text-left'>
          <h1 className='text-4xl md:text-6xl font-semibold pb-10'>About Me</h1>
          <p className='text-lg md:text-2xl leading-relaxed text-[#fff5e9ac] pb-10'>Hello! I'm Nikhil Prasad, a Frontend Developer who loves building websites and web applications. I enjoy working with React and Tailwind CSS and constantly challenge myself by creating projects that help me grow as a developer. My goal is to become a Full Stack Developer and build impactful software.</p>
          <div className='flex flex-col sm:flex-row gap-2 sm:gap-8'>
            <span className='font-semibold text-xl w-full sm:w-35'>Name: </span>
            <span className='text-xl text-[#fff5e9ac]'>Nikhil Prasad</span>
          </div>
          <div className='flex flex-col sm:flex-row gap-2 sm:gap-8'>
            <span className='font-semibold text-xl w-full sm:w-35'>Role: </span>
            <span className='text-xl text-[#fff5e9ac]'>Frontend Developer</span>
          </div>
          <div className='flex flex-col sm:flex-row gap-2 sm:gap-8'>
            <span className='font-semibold text-xl w-full sm:w-35'>Education: </span>
            <span className='text-xl text-[#fff5e9ac]'>Bachelor of Computer Applications (BCA)</span>
          </div>
          <div className='flex flex-col sm:flex-row gap-2 sm:gap-8'>
            <span className='font-semibold text-xl w-full sm:w-35'>Skills: </span>
            <span className='text-xl text-[#fff5e9ac]'>HTML, CSS, JavaScript, React, Tailwind CSS, Git, GitHub</span>
          </div>
          <div className='flex flex-col sm:flex-row gap-2 sm:gap-8 pb-10'>
            <span className='font-semibold text-xl w-full sm:w-35'>Goal: </span>
            <span className='text-xl text-[#fff5e9ac]'>Becoming a Full Stack Developer</span>
          </div>
          <p className='text-2xl md:text-3xl pb-4'>5+ Projects Completed</p>
          <div className='text-xl md:text-2xl flex justify-center md:justify-start'><a href={resume} target='_blank' rel="noopener noreferrer"><button className='bg-[#FFF5E9] text-black p-3 rounded-lg hover:bg-[#dacdbc]
          transition-all duration-200'>My Resume</button></a></div>
        </div>
      </div>
    </section>
  )
}

export default About
