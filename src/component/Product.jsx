import rasm1 from '../assets/product1.svg'
import rasm2 from '../assets/product2.svg'
import rasm3 from '../assets/product3.svg'

function Product() {
  return (
    <section className='w-full bg-sky-200 mb-20 '>
        <h2 className='text-center text-3xl mb-15 pt-10'>Product and Service</h2>
      <div className='flex items-center justify-between gap-2.5 pb-20 mr-20 ml-20'>
        <div>
        <img src={rasm1} alt="" />
        <h3 className='text-2xl mt-3.5 text-[#ee4248] mb-3.5'>Our Product</h3>
        <p className='w-70 mb-6'>Our product is made on the base of our team’s careful research and analyses, ranging from 
            internet based application.</p>
            <button className='bg-rose-500 p-2 text-white pl-5 pr-5 rounded-xl cursor-pointer hover:bg-amber-400'>Read More</button>
      </div>
      <div>
        <img src={rasm2} alt="" />
        <h3 className='text-2xl mt-3.5 text-[#ee4248] mb-3.5'>Our Service</h3>
        <p className='w-70 mb-6'>DSI’s shared service solutions focus on the front-end based software development, designed specifically 
            for the banking and financial sectors.
           </p>
            <button className='bg-rose-500 p-2 text-white pl-5 pr-5 rounded-xl cursor-pointer hover:bg-amber-400'>Read More</button>
      </div>
      <div>
        <img src={rasm3} alt="" />
        <h3 className='text-2xl mt-3.5 text-[#ee4248] mb-3.5'>Our Technology</h3>
        <p className='w-70 mb-6'>First JAVA, runs on more than 850 million personal computers worldwide, and on 
            billions of devices worldwide, including mobile and TV devices.</p>
            <button className='bg-rose-500 p-2 text-white pl-5 pr-5 rounded-xl cursor-pointer hover:bg-amber-400'>Read More</button>
      </div>
      </div>
      
    </section>
  )
}

export default Product
