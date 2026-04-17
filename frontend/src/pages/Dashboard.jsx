import React from 'react'
import { useNavigate } from 'react-router-dom';

function Dashboard() {
    const navigate = useNavigate();
    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    }
    return (
        <div>

            <div className='flex flex-col justify-center items-center h-[600px]'>
                <div className='bg-teal-800 py-3 px-6 rounded-lg text-white text-2xl'>
                    Welcome Back User
                </div>
                <p className='mt-6 text-green-700 text-semibold'>You're Successfully Logged in</p>
            </div>

                <div className='p-6'>
                    <button onClick={logout} className='bg-red-200 py-2 px-4 rounded-lg text-red-500 font-semibold cursor-pointer'>Logout</button> 
                </div>
        </div>
    )
}

export default Dashboard