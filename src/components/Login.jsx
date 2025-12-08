import React from 'react'

const Login = () => {
  return (
    <div className='flex flex-col text-white'>
      <div className='flex items-center flex-col gap-2'>
        <h1 className='text-4xl font-bold mb-6'> Login </h1>
        <input className='border-0 border-b-2 focus:outline-none rounded-none w-1/3 p-2 placeholder:text-center' type="text" placeholder='UserName' />
        <input className='border-0 border-b-2 focus:outline-none rounded-none w-1/3 p-2 mb-6 placeholder:text-center' type="password" placeholder='Password' />
        <h2 className='text-left w-1/3 uppercase cursor-pointer'> Forgot Your Password? </h2>
        <button className='px-6 py-2 rounded bg-black text-white cursor-pointer active:scale-95'> Sign in </button>
        <h2 className='text-center w-1/3 uppercase cursor-pointer'> Create Account </h2>
      </div>
     
    </div>
  )
}

export default Login