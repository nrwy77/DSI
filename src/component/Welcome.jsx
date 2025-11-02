import rasm from '../assets/panaa.svg'

function Welcome() {
  return (
    <section className=" w-full bg-[#f6f6f6] mb-10 flex items-center justify-between ">
      <div className='p-15'>
        <img src={rasm} alt="" />
      </div>
      <div className='mr-15'>
        <h2 className='text-3xl text-[#ee4248]'>Welcome to Dwidasa Samsara <br /> Indonesia DSI</h2>
        <p className='w-lg mb-8 mt-8'>Dwidasa Samsara Indonesia (DSI) was firstly established in 2010 by the founders, who each of 
            them has a common end objective to innovate new creations by making the most of the ever-growing 
            information technology through DSI’s distinct front-end based application concept.
            </p>
        <p className='w-lg'>
            Managed by a team of professional experts with extensive experience and impressive track 
            records, DSI believes that continuous improvements and innovations assure your business
             to run effectively and efficiently.
        </p>
      </div>
    </section>
  )
}

export default Welcome
