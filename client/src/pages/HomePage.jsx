import React, { useEffect, useState } from 'react'
import InterviewBro from '../assets/ai-artwork-video_222e096c-687c-4d81-bd8c-0c718f54f517.mp4'
import InterviewBroImage from '../assets/interview-bro_1.png'
import Card_1 from '../assets/card_1.png'
import Card_2 from '../assets/card_2.png'
import Card_3 from '../assets/card_3.png'
import Card_4 from '../assets/card_4.png'
import { useNavigate } from 'react-router-dom'
import GoogleOneTapLogin from '../components/GoogleOneTap'

const HomePage = () => {
    const navigate = useNavigate();
    const [showGoogleOneTap, setShowGoogleOneTap] = useState(true);

    useEffect(() => {
        setShowGoogleOneTap(true)
    }, [])

    return (
        <>
            {showGoogleOneTap && <GoogleOneTapLogin />}
            <div className='max-w-7xl mx-auto px-4 sm:px-6'>
                <div className='flex flex-col md:flex-row gap-8 justify-center mt-5 max-w-[960px] mx-auto items-center'>
                    <div className='flex flex-col w-full md:w-[496px] gap-6 sm:gap-8 mt-6 md:mt-10'>
                        <div className='flex flex-col gap-4 sm:gap-6'>
                            <h1 className='font-inter text-black text-3xl sm:text-4xl lg:text-5xl font-black text-center md:text-left leading-tight'>
                                Your AI Assistant for Interview Questions
                            </h1>
                            <p className='font-inter text-[#0D141C] text-sm sm:text-base font-normal text-center md:text-left'>
                                InterviewAI generates tailored technical and behavioral interview questions using AI. Select the job role, experience level, and question type to get started instantly. Export, save, and manage your question sets with ease and efficiency.
                            </p>
                        </div>
                        <div className='flex flex-row gap-3 justify-center md:justify-start'>
                            <button className='bg-[#1A80E5] text-white px-5 py-3 rounded-xl font-bold text-sm sm:text-base transition-transform hover:scale-105 shadow-md active:scale-95' onClick={() => navigate('/overview')} >Try Now</button>
                            <button className='bg-[#E8EDF2] text-black px-5 py-3 rounded-xl font-bold text-sm sm:text-base transition-transform hover:scale-105 shadow-sm active:scale-95'>Watch Demo</button>
                        </div>
                    </div>
                    <div className='mt-6 md:mt-10 w-full max-w-[420px]'>
                        {/* <img src={InterviewBroImage} alt="" className='w-[420px] h-[380px]' /> */}
                        <video src={InterviewBro} autoPlay muted loop className='w-full h-auto border-transparent rounded-lg shadow-lg'></video>
                    </div>
                </div>
                <div className='flex flex-col mt-9 max-w-[1000px] mx-auto'>
                    <div className='pl-4 pb-3 pr-4 pt-5'>
                        <h1 className='font-inter text-black text-3xl font-bold'>Key Features</h1>
                    </div>
                    {/* <div className='flex gap-4 mx-auto'>
                    <div className='flex flex-col items-center w-60 bg-white p-6 border border-[#d9d9d9] rounded-lg transition-transform transform hover:-translate-y-1 hover:shadow-xl'>
                        <img src={Card_1} alt="" className='w-[100px] h-[100px] self-center mb-5' />
                        <h3 className='text-2xl font-medium mb-3 text-[#1E1E1E]'>Role & Level</h3>
                        <p className='text-base text-[#757575] text-center'>
                            Pick a job role and experience level to generate role-specific questions with precision.
                        </p>
                    </div>
                    <div className='flex flex-col items-center w-60 bg-white p-6 border border-[#d9d9d9] rounded-lg transition-transform transform hover:-translate-y-1 hover:shadow-xl'>
                        <img src={Card_1} alt="" className='w-[100px] h-[100px] self-center mb-5' />
                        <h3 className='text-2xl font-medium mb-3 text-[#1E1E1E]'>Question Type</h3>
                        <p className='text-base text-[#757575] text-center'>
                            Pick a job role and experience level to generate role-specific questions with precision.
                        </p>
                    </div>
                    <div className='flex flex-col items-center w-60 bg-white p-6 border border-[#d9d9d9] rounded-lg transition-transform transform hover:-translate-y-1 hover:shadow-xl'>
                        <img src={Card_1} alt="" className='w-[100px] h-[100px] self-center mb-5' />
                        <h3 className='text-2xl font-medium mb-3 text-[#1E1E1E]'>AI-Generated Questions</h3>
                        <p className='text-base text-[#757575] text-center'>
                            Get smart, relevant questions instantly with the power of AI-driven generation
                        </p>
                    </div>
                    <div className='flex flex-col items-center w-60 bg-white p-6 border border-[#d9d9d9] rounded-lg transition-transform transform hover:-translate-y-1 hover:shadow-xl'>
                        <img src={Card_1} alt="" className='w-[100px] h-[100px] self-center mb-5' />
                        <h3 className='text-2xl font-medium mb-3 text-[#1E1E1E]'>Export & Save Options</h3>
                        <p className='text-base text-[#757575] text-center'>
                            Download questions as PDF or save them for future use in your personal library.
                        </p>
                    </div>
                </div> */}
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mx-auto max-w-7xl px-4 py-8'>
                        <div className='flex flex-col items-center bg-white p-8 border border-[#e0e0e0] rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300'>
                            <img src={Card_1} alt="Role & Level" className='w-24 h-24 mb-4' />
                            <h3 className='text-xl font-semibold mb-2 text-[#1E1E1E]'>Role & Level</h3>
                            <p className='text-sm text-[#6b7280] text-center leading-relaxed'>
                                Pick a job role and experience level to generate role-specific questions with precision.
                            </p>
                        </div>
                        <div className='flex flex-col items-center bg-white p-8 border border-[#e0e0e0] rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300'>
                            <img src={Card_2} alt="Question Type" className='w-24 h-24 mb-4' />
                            <h3 className='text-xl font-semibold mb-2 text-[#1E1E1E]'>Question Type</h3>
                            <p className='text-sm text-[#6b7280] text-center leading-relaxed'>
                                Select a question type to tailor the focus and style of your generated questions.
                            </p>
                        </div>
                        <div className='flex flex-col items-center bg-white p-8 border border-[#e0e0e0] rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300'>
                            <img src={Card_3} alt="AI-Generated Questions" className='w-24 h-24 mb-4' />
                            <h3 className='text-xl font-semibold mb-2 text-[#1E1E1E]'>AI-Generated Questions</h3>
                            <p className='text-sm text-[#6b7280] text-center leading-relaxed'>
                                Get smart, relevant questions instantly with the power of AI-driven generation.
                            </p>
                        </div>
                        <div className='flex flex-col items-center bg-white p-8 border border-[#e0e0e0] rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300'>
                            <img src={Card_4} alt="Export & Save Options" className='w-24 h-22 mb-4' />
                            <h3 className='text-xl font-semibold mb-2 text-[#1E1E1E]'>Export & Save Options</h3>
                            <p className='text-sm text-[#6b7280] text-center leading-relaxed'>
                                Download questions as PDF or save them for future use in your personal library.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HomePage