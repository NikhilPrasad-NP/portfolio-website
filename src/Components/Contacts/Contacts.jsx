import React from 'react'

const Contacts = () => {
  return (
    <section className='flex justify-center scroll-mt-24' id='contact'>
      <div className='w-[90%] lg:w-[80%] py-10'>
        <div className='flex flex-col md:flex-row justify-between items-center text-white gap-10 md:gap-6 py-10'>
          <div className='text-white w-full md:w-[50%] flex flex-col gap-8 text-center md:text-left'>
            <h2 className='text-white text-3xl md:text-5xl'>Contact</h2>
            <h3 className='text-white text-4xl md:text-6xl font-bold'>Want to connect ?</h3>
            <h3 className='text-white text-4xl md:text-6xl font-bold'>Let's talk!</h3>
            <p className='text-white text-lg md:text-2xl'>Email: nikhilprasad2411@gmail.com</p>
            <div className="flex justify-center md:justify-start">
              <button className='bg-[#FFF5E9] text-black  p-5 rounded-lg hover:bg-[#dacdbc]
          transition-all duration-200 w-40 mt-5'>Send Message</button>
            </div>
          </div>
          <div className='w-full md:w-[40%]'>
            <form action="" className='flex flex-col gap-5 '>
              <input type='text' placeholder='Name' className='border-b text-white placeholder:text-white p-2 text-base md:text-xl focus:outline-none focus:border-[#FFF5E9]' />
              <input type="email" placeholder='Email' className='border-b text-white placeholder:text-white p-2 text-base md:text-xl focus:outline-none focus:border-[#FFF5E9]' />
              <textarea name="" id="" className='border-b h-40 placeholder:text-white p-2 text-base md:text-xl focus:outline-none focus:border-[#FFF5E9]' placeholder='Message'></textarea>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contacts
