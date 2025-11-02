import logo from '../assets/logo.svg'
import rasm1 from '../assets/mail.svg'
import rasm2 from '../assets/uy.svg'
import rasm3 from '../assets/shuffle.svg'
function Header() {
  return (
    <header className='max-w-full mt-10'>
      <div className='flex items-center justify-center gap-30 pl-10 pr-10'>
       <div className="img">
         <img src={logo} alt="" />
          </div>
         <ul className='flex items-center justify-center gap-20 font-bold text-black-50'>
            <li className='hover:bg-amber-300 cursor-pointer rounded-md'>Services</li>
            <li className='hover:bg-amber-300 cursor-pointer rounded-md' >Product</li>
            <li className='hover:bg-amber-300 cursor-pointer rounded-md'>Technology</li>
            <li className='hover:bg-amber-300 cursor-pointer rounded-md'>About <select>
                <option value=""> 
                    </option></select></li>
            <li className='hover:bg-amber-300 cursor-pointer rounded-md'>Client <select>
                <option value=""></option></select></li>
           
         </ul>
     <div className='flex items-center justify-center gap-5'>
        <img src={rasm1} alt="" />
        <img src={rasm2} alt="" />
        <img src={rasm3} alt="" />
     </div>
      </div>
    </header>
  )
}

export default Header
