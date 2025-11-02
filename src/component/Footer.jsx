import logo from '../assets/logo.svg'

function Footer() {
  return (
    <footer>
      <div className='flex items-start justify-start gap-10 ml-18 mb-15'>
        <div>
            <img className='mb-3.5' src={logo} alt="" />
            <h4 className='text-lg font-bold mb-2'>PT Dwidasa Samsara Indonesia   </h4>
               <span className='text-[#263238]'>Ruko Jalur Sutera 29A No. 53</span>   <br />
               <span className='text-[#263238]'>Alam Sutera Serpong, Tangerang 15323</span>           
        </div>
        <div>
        <h3 className='text-lg font-bold mb-13'>Contact</h3>
        <span className='text-[#263238]'>Phone : +62.21.5314.1135</span> <br />
          <span className='text-[#263238]'>Fax : +62.21.5314.1135</span> <br />
       <span className='text-[#263238]'>Email : community@dwidasa.com</span> <br />
        </div>
      </div>
    </footer>
  )
}

export default Footer
