import React from 'react'
import { User, Mail,Lock, Eye ,Square } from 'lucide-react';


const Registration = () => {
  return (
    <div className='flex flex-col items-center mx-auto min-h-screen'>
    <div className=" flex flex-col bg-white rounded shadow-md pt-8 px-6 pb-8 mb-4 max-w-lg w-full">
        <h3 className="text-lg font-grey mb-4 text-center">Create Your Account</h3>
        <h1 className="text-2xl font-bold text-center mb-5 ">Sign Up</h1>
        <form>
            <div className="mb-4">
                <label className="  block mb-2 text-gray-800 text-sm font-md htmlFor-name">
                    <h6 className='my-3 font-md text-gray-800 '>Full Name </h6>
                      <User  className='text-gray-500     inline-block absolute w-5 my-1 mx-2'/>
                       <input type="text" id="name" placeholder ="Enter your name" className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-8 text-gray-700 leading-tight" />
                   </label>
                    <label className="  block mb-2 text-gray-800 text-sm font-md htmlFor-name">
                    <h6 className='my-3 font-md text-gray-800 '>Email address </h6>
                      < Mail className=' text-gray-500 inline-block absolute w-5 my-1 mx-2'/>
                       <input type="text" id="name" placeholder ="Enter your email" className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-8 text-gray-700 leading-tight" />
                   </label>
                     
                     <label className="  block mb-2 text-gray-800 text-sm font-md htmlFor-name">
                    <h6 className='my-3 font-md text-gray-800 '>Password </h6>
                      < Lock className=' text-gray-500 inline-block absolute w-5 my-1 mx-2'/>
                      <input type="text" id="name" placeholder ="Create a password " className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-8 text-gray-700 leading-tight" />
                      < Eye className=' text-gray-500 inline-block absolute w-5 my-1 right-130'/>
                   </label>
                   <label className="  block mb-2 text-gray-800 text-sm font-md htmlFor-name mb-5">
                    <h6 className='my-3 font-md text-gray-800 '> Confirm Password </h6>
                      < Lock className=' text-gray-500 inline-block absolute w-5 my-1 mx-2'/>
                      <input type="text" id="name" placeholder ="Confirm your password" className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-8 text-gray-700 leading-tight" />
                      < Eye className=' text-gray-500 inline-block absolute w-5 my-1 right-130'/>
                   </label>
                   <label className='flex items-center mb-4'>
                     <Square className='text-gray-500 inline-block absolute w-5 my-1 mx-2'/> 
                        <span className='text-gray-500 ml-8'>I agree to the </span> 
                        <span className='text-green-500 mx-1'>Terms and Conditions</span> 
                        <span className='text-gray-500 mx-1'> and </span>  
                        <span className='text-green-500 mx-1'>Privacy Policy </span>
                 </label>
                 <div>
                    <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded max-w-[600px] w-full text-center justify-center ">
                        Create an Account
                    </button>
                 </div>
                 <div className='text-center mt-4'>
                    <span className='text-gray-500'>Already have an account? Log in</span>
                    </div>
            </div>
        </form>
    </div>
    </div>
  )
}
  export default Registration;       
        