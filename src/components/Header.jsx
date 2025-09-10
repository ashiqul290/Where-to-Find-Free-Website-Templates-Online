import React from 'react'

const Header = () => {
  return (
    <>
    <header className='bg-white z-50 py-[8px] flex justify-around items-center bg[white] shadow-md shadow-gray-300  fixed w-full left-0 top-0 z-05 '>
    <img className=' w-[200px]' src="src/assets/img/Logo-My-Codeless-Website.png" alt="logo" />
   <div className=' flex items-center gap-[10px] '>
     <nav >
        <ul className=' flex  gap-[20px] text-[16px] font-[700]'>
            <li><a href="">Home</a></li>
            <li><a href="">Tools</a></li>
            <li><a href="" className=' flex gap-[5px]'>Blog<i class="fa-solid fa-angle-down"></i></a></li>
            <li><a href="" className=' flex gap-[5px]'>About us<i class="fa-solid fa-angle-down"></i></a></li>
            <li><a href="" className=' flex gap-[5px]'>Our services<i class="fa-solid fa-angle-down"></i></a></li>
        </ul>
    </nav>
    <button className='btn1 p-[10px] border-2  border-blue-300 rounded-[50px] bg-blue-500 text-white font-[600] '>Free Website Templates</button>
    <button className='btn2 p-[10px] border-2  border-blue-300 rounded-[50px] text-[16px] font-[500]'>Best Website Examples <i class="fa-solid fa-angle-down"></i></button>
    
    <div >
        <a href="" className=' flex gap-[5px] font-[600]'>English <i class="fa-solid fa-angle-down"></i></a>
    </div>
   </div>

    </header>
  
    </>
  )
}

export default Header