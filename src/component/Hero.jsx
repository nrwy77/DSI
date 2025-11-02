import hero from '../assets/pana.svg'

function Hero() {
  return (
    <section className='max-w-7xl m-21'>
     <div className="wrapper  flex items-center justify-center gap-17">
        <div className="text">
             <h1 className='font-bold text-5xl leading-1.34 text-black-900 mb-5'>Making the most of the <br /> ever-growing <br />
                <span className='text-[#ee4248]'>Information Technology</span> </h1>   
            <p className='text-2xl mb-5 text-[#30444e]'>Managed by a team of professional experts with extensive experience 
              and impressive track records</p>
            <button className='bg-rose-500 p-2 text-white pl-5 pr-5 rounded-xl cursor-pointer'>Read More</button>
        </div>
        <div className="img">
            <img src={hero} alt="" />
        </div>
     </div>
    </section>
  )
}

export default Hero
