import React from 'react'
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faCode } from "@fortawesome/free-solid-svg-icons";
// import Image from '../assets/ChatGPT Image Jul 22, 2025, 08_30_54 PM.png'
import { useNavigate } from 'react-router-dom';
import Doc_image from '../assets/doc_img.png'
import Robot from '../assets/robot.png'

const Overview = () => {
    const navigate = useNavigate();

    return (
        <div className='px-4 sm:px-6'>
            <div className='max-w-7xl mx-auto flex flex-col gap-6 md:gap-8'>
                <div className='flex flex-col gap-3 items-center w-full text-white p-4 sm:p-6'>
                    <div className="flex flex-col sm:flex-row items-center gap-2">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#6070f6] font-montserrat text-center">Welcome to Interview Question Generator</h1>
                        <div className="flex items-center space-x-2">
                            <span className="text-3xl sm:text-4xl animate-wave origin-[70%_70%] inline-block">
                                👋
                            </span>
                        </div>
                    </div>
                    <p className="text-[#515e71] text-base sm:text-lg md:text-[20px] mt-8 md:mt-16 text-center">Ready to create your perfect interview question? ✨</p>
                    <p className="text-gray-400 text-xs sm:text-sm mt-2 italic text-center">
                        "Clean code always looks like it was written by someone who cares." <br /> — Robert C. Martin
                    </p>
                    <h2 className="text-[#1e293b] mt-4 md:mt-6 text-xl sm:text-2xl font-bold text-center">How would you like to generate your interview questions? 🤔</h2>
                </div>
                <div className='flex flex-col md:flex-row justify-center items-stretch w-full gap-6 px-4 pb-10'>
                    <div className="group max-w-[400px] rounded-xl p-[2px] cursor-pointer" onClick={() => navigate('/upload')}>
                        <div className="flex flex-col gap-3 items-center bg-[#fefefe] rounded-xl p-7 border border-gray-500 z-10 
                group-hover:scale-105 transition-all duration-500 ease-in-out 
                group-hover:border-blue-500 
                group-hover:shadow-[0_0_10px_5px_rgba(29,146,237,0.6)] 
                group-hover:blur-[0.5px]">

                            <img src={Doc_image} alt="" className='h-20' />

                            <h1 className="text-[#1e293b] mt-6 text-2xl font-bold">From Document</h1>

                            <p className="text-[#64748b] text-sm mt-2 text-center">
                                Upload your job description, resume, or any document and
                                we'll generate relevant interview questions based on the
                                content.
                            </p>
                        </div>
                    </div>
                    <div className="group max-w-[400px] rounded-xl p-[2px] cursor-pointer" onClick={() => navigate('/generator')}>
                        <div className="flex flex-col gap-3 items-center bg-[#fefefe] rounded-xl p-7 border border-gray-500 z-10 
                group-hover:scale-105 transition-all duration-500 ease-in-out 
                group-hover:border-blue-500 
                group-hover:shadow-[0_0_10px_5px_rgba(29,146,237,0.6)] 
                group-hover:blur-[0.5px]">
                            {/* <FontAwesomeIcon icon={faCode} style={{ color: "#1d92ed" }} size="2x" /> */}
                            <img src={Robot} alt="" className='w-36 h-24' />

                            <h1 className="text-[#1e293b] mt-2 text-2xl font-bold">AI-Based Generation</h1>

                            <p className="text-[#64748b] text-sm mt-2 text-center">
                                Let our Al create customized interview questions based on job
                                roles skills, experience levels, and industry-specific
                                requirements.
                            </p>
                        </div>
                    </div>
                </div>

                {/* <footer className='pb-4 max-w-7xl mx-auto w-full'>
                    <hr className="my-6 border border-purple-400 opacity-50 w-full mx-auto rounded-md" />
                    <div className='text-white'>
                        © 2025 ReviewerAI. All rights reserved.
                    </div>
                </footer> */}
            </div>
        </div>
    )
}

export default Overview