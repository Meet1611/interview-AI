// import React, { useRef, useState } from 'react'
// import { RxLightningBolt } from "react-icons/rx";
// import { IoIosArrowDown } from "react-icons/io";
// import axios from 'axios';
// import InterviewQuestions from './InterviewQuestions';
// import { useForm, Controller } from 'react-hook-form';
// import JobTitleSelect from '../components/JobTitleSelect';

// const Generator = () => {
//     // const [jobTitle, setJobTitle] = useState("");
//     const { handleSubmit, control } = useForm({
//         defaultValues: { jobTitle: '', level: '', type: '', format: '', model: '' },
//     });

//     const [levelIsOpen, setLevelIsOpen] = useState(false);
//     const [typeIsOpen, setTypeIsOpen] = useState(false);
//     const [formatIsOpen, setFormatIsOpen] = useState(false);
//     const [modelIsOpen, setModelIsOpen] = useState(false);
//     const [isLoading, setIsLoading] = useState(false);

//     const levelOptions = ["Entry-level", "Mid-level", "Senior", "Any"];
//     const typeOptions = ["technical", "behavioral", "situational", "mixed"];
//     const formatOptions = ['standard', 'mcq'];
//     const modelOptions = ["Llama4 Scout", "Llama3.3 70B", "GPT OSS 120", "Kimi K2", "Deepseek R1"]
//     const modelOptionsValues = {
//         "Llama4 Scout": "meta-llama/llama-4-scout-17b-16e-instruct",
//         "Llama3.3 70B": "llama-3.3-70b-versatile",
//         "GPT OSS 120": "openai/gpt-oss-120b",
//         "Kimi K2": "moonshotai/kimi-k2-instruct",
//         "Deepseek R1": "deepseek-r1-distill-llama-70b"
//     }

//     const [questionData, setQuestionData] = useState(null);

//     const capitalizeFirst = (str) => {
//         if (!str) return '';
//         return str[0].toUpperCase() + str.slice(1).toLowerCase();
//     };


//     const onSubmit = async (data) => {
//         setIsLoading(true);
//         console.log(data);

//         // const dataToPass = {
//         //     "job_title": data.joTitle,
//         //     "seniority_level": data.level,
//         //     "question_type": data.type,
//         //     "question_level": "hard",
//         //     "num_questions": 3,
//         //     "answer_length": "medium",
//         //     "model": "llama3-8b-8192"
//         // }

//         const dataToPass = {
//             "job_title": data.jobTitle,
//             "seniority_level": data.level,
//             "question_type": data.type,
//             "question_format": data.format,
//             "question_level": "medium",
//             "num_questions": 10,
//             "answer_length": "medium",
//             "model": data.model
//         }

//         console.log(dataToPass);


//         try {
//             const response = await axios.post('http://localhost:8000/generate_questions', dataToPass);
//             console.log("Python response : ", response);

//             setQuestionData(response.data);
//         }
//         catch (err) {
//             console.log("Error in generating the questions : ", err);
//         }
//         setIsLoading(false);
//     };

//     return (
//         <div className='max-w-7xl mx-auto'>
//             <div className='flex flex-col gap-2 items-center justify-center mt-8'>
//                 <h1 className='text-[45px] font-montserrat font-bold tracking-wider bg-gradient-to-r from-[#3c8dff] via-[#0b4bb1] to-[#040b80] bg-clip-text text-transparent'>Free Interview Questions Generator</h1>
//                 <p className='text-gray-800 text-[20px] opacity-85'>Get tailored interview questions for any job, skill level, or industry in seconds.</p>
//             </div>
//             <div className='p-5 mt-7 max-w-[1150px] mx-auto'>
//                 <div className='flex flex-col gap-12 p-6 w-full bg-white mx-auto rounded-2xl border border-[#e5e5e5] shadow-[0_4px_40px_rgba(11,75,177,0.2)] transition-shadow hover:shadow-[0_6px_40px_rgba(11,75,177,0.25)]'>
//                     {/* <input type="text" placeholder='Job Title' className='bg-[#edf2f6] rounded-lg px-6 py-4 placeholder:text-slate-700' /> */}
//                     {/* <div class="relative">
//                         <input
//                             type="text"
//                             id="jobTitle"
//                             value={jobTitle}
//                             onChange={(e) => setJobTitle(e.target.value)}
//                             placeholder=" "
//                             class="peer w-full bg-[#edf2f6] rounded-lg px-6 py-4 text-slate-900 placeholder-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         />
//                         <label
//                             for="jobTitle"
//                             class={`absolute left-6 top-4 font-inter text-slate-700 text-sm transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-700 peer-focus:top-1 peer-focus:text-xs peer-focus:text-black peer-focus:font-bold ${jobTitle ? 'top-1 text-xs text-black' : 'top-4 text-base text-slate-700'} `}
//                         >
//                             Job Title
//                         </label>
//                     </div> */}

//                     <form onSubmit={handleSubmit(onSubmit)} className='flex gap-3 w-full'>
//                         {/* <div className='w-full'>
//                             <Controller
//                                 name="jobTitle"
//                                 control={control}
//                                 render={({ field }) => (
//                                     <div className="relative">
//                                         <input
//                                             {...field}
//                                             type="text"
//                                             id="jobTitle"
//                                             placeholder=" "
//                                             className="peer w-full bg-[#edf2f6] transition-all duration-300 rounded-lg px-6 py-4 text-slate-900 placeholder-transparent focus:outline-none focus:ring-1 focus:ring-[#c9d1d6] focus:bg-white hover:bg-[#e2e8f0]"
//                                         />
//                                         <label
//                                             for="jobTitle"
//                                             className={`
//                                                     absolute left-6 font-inter text-sm transition-all duration-200
//                                                 ${field.value
//                                                     ? 'top-1 text-xs font-bold text-black'
//                                                     : 'top-4 text-base text-red-700'}
//                                                     peer-focus:top-1 peer-focus:text-xs peer-focus:font-bold peer-focus:text-black
//                                                     peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-700
//                                                 `}
//                                         >
//                                             Job Title
//                                         </label>
//                                     </div>
//                                 )}
//                             />
//                         </div> */}
                        
//                         <JobTitleSelect control={control} name="jobTitle" />
//                         <div className='w-full'>
//                             <Controller
//                                 control={control}
//                                 name="level"
//                                 rules={{ required: true }}
//                                 render={({ field }) => (
//                                     <div className="relative">
//                                         {/* <label className="block text-sm text-slate-700 mb-1">Job Title</label> */}
//                                         <button
//                                             type="button"
//                                             onClick={() => {
//                                                 field.onChange('');
//                                                 setLevelIsOpen(!levelIsOpen);
//                                             }
//                                             } // Just for dropdown toggle demo
//                                             className="w-full text-left transition-all duration-200 bg-[#edf2f6] px-6 py-4 rounded-lg hover:bg-[#e2e8f0]"
//                                         >
//                                             {field.value || 'Seniority Level'}
//                                         </button>
//                                         {/* <IoIosArrowDown className={`absolute text-2xl right-3 top-4 transform transition-transform  duration-300 ${levelIsOpen ? 'rotate-180' : ''}`} /> */}
//                                         <svg className={`w-6 h-6 absolute right-3 top-4 text-gray-500 transform transition-transform duration-300 ${levelIsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>

//                                         {levelIsOpen && (
//                                             <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg transition-all duration-500 ease-in-out">
//                                                 {levelOptions.map((option) => (
//                                                     <li
//                                                         key={option}
//                                                         onClick={() => {
//                                                             setLevelIsOpen(false);
//                                                             field.onChange(option);
//                                                         }}
//                                                         className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
//                                                     >
//                                                         {option}
//                                                     </li>
//                                                 ))}
//                                             </ul>)}
//                                     </div>
//                                 )}
//                             />
//                         </div>
//                         <div className='w-full'>
//                             <Controller
//                                 control={control}
//                                 name="type"
//                                 rules={{ required: true }}
//                                 render={({ field }) => (
//                                     <div className="relative">
//                                         {/* <label className="block text-sm text-slate-700 mb-1">Job Title</label> */}
//                                         <button
//                                             type="button"
//                                             onClick={() => {
//                                                 field.onChange('');
//                                                 setTypeIsOpen(!typeIsOpen);
//                                             }
//                                             } // Just for dropdown toggle demo
//                                             className="w-full text-left transition-all duration-200 bg-[#edf2f6] px-6 py-4 rounded-lg hover:bg-[#e2e8f0]"
//                                         >
//                                             {field.value ? capitalizeFirst(field.value) : 'Question type'}
//                                         </button>
//                                         {/* <IoIosArrowDown className='absolute text-2xl right-3 top-4' /> */}
//                                         <svg className={`w-6 h-6 absolute right-3 top-4 text-gray-500 transform transition-transform duration-300 ${typeIsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>


//                                         {typeIsOpen && (
//                                             <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg transition-all duration-500 ${}">
//                                                 {typeOptions.map((option) => (
//                                                     <li
//                                                         key={option}
//                                                         onClick={() => {
//                                                             setTypeIsOpen(false);
//                                                             field.onChange(option);
//                                                         }}
//                                                         className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
//                                                     >
//                                                         {capitalizeFirst(option)}
//                                                     </li>
//                                                 ))}
//                                             </ul>)}
//                                     </div>
//                                 )}
//                             />
//                         </div>
//                         <div className='w-full'>
//                             <Controller
//                                 control={control}
//                                 name="format"
//                                 rules={{ required: true }}
//                                 render={({ field }) => (
//                                     <div className="relative">
//                                         {/* <label className="block text-sm text-slate-700 mb-1">Job Title</label> */}
//                                         <button
//                                             type="button"
//                                             onClick={() => {
//                                                 field.onChange('');
//                                                 setFormatIsOpen(!formatIsOpen);
//                                             }
//                                             } // Just for dropdown toggle demo
//                                             className="w-full text-left transition-all duration-200 bg-[#edf2f6] px-6 py-4 rounded-lg hover:bg-[#e2e8f0]"
//                                         >
//                                             {field.value ? capitalizeFirst(field.value) : 'Question format'}
//                                         </button>
//                                         {/* <IoIosArrowDown className='absolute text-2xl right-3 top-4' /> */}
//                                         <svg className={`w-6 h-6 absolute right-3 top-4 text-gray-500 transform transition-transform duration-300 ${formatIsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>


//                                         {formatIsOpen && (
//                                             <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg transition-all duration-500 ${}">
//                                                 {formatOptions.map((option) => (
//                                                     <li
//                                                         key={option}
//                                                         onClick={() => {
//                                                             setFormatIsOpen(false);
//                                                             field.onChange(option);
//                                                         }}
//                                                         className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
//                                                     >
//                                                         {option === 'standard' && 'Standard'}
//                                                         {option === 'mcq' && 'MCQ'}
//                                                     </li>
//                                                 ))}
//                                             </ul>)}
//                                     </div>
//                                 )}
//                             />
//                         </div>
//                         <div className='w-full'>
//                             <Controller
//                                 control={control}
//                                 name="model"
//                                 rules={{ required: true }}
//                                 render={({ field }) => (
//                                     <div className="relative">
//                                         {/* <label className="block text-sm text-slate-700 mb-1">Job Title</label> */}
//                                         <button
//                                             type="button"
//                                             onClick={() => {
//                                                 field.onChange('');
//                                                 setModelIsOpen(!modelIsOpen);
//                                             }
//                                             } // Just for dropdown toggle demo
//                                             className="w-full text-left transition-all duration-200 bg-[#edf2f6] px-6 py-4 rounded-lg hover:bg-[#e2e8f0]"
//                                         >
//                                             {Object.keys(modelOptionsValues).find(
//                                                 key => modelOptionsValues[key] === field.value
//                                             ) || 'Model'}
//                                         </button>
//                                         {/* <IoIosArrowDown className='absolute text-2xl right-3 top-4' /> */}
//                                         <svg className={`w-6 h-6 absolute right-3 top-4 text-gray-500 transform transition-transform duration-300 ${modelIsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>


//                                         {modelIsOpen && (
//                                             <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg transition-all duration-500 ${}">
//                                                 {modelOptions.map((option) => (
//                                                     <li
//                                                         key={option}
//                                                         onClick={() => {
//                                                             setModelIsOpen(false);
//                                                             field.onChange(modelOptionsValues[option]);
//                                                         }}
//                                                         className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
//                                                     >
//                                                         {option}
//                                                     </li>
//                                                 ))}
//                                             </ul>)}
//                                     </div>
//                                 )}
//                             />
//                         </div>
//                         <button
//                             className='flex gap-3 max-h-9 bg-gradient-to-r from-[#1864c6] to-[#183ea3] text-white rounded-lg px-6 py-7 transition-all duration-300 font-poppins font-semibold items-center justify-center'
//                         >
//                             {isLoading ? (
//                                 <>
//                                     <svg
//                                         className="animate-spin h-5 w-5 text-white"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         fill="none"
//                                         viewBox="0 0 24 24"
//                                     >
//                                         <circle
//                                             className="opacity-25"
//                                             cx="12"
//                                             cy="12"
//                                             r="10"
//                                             stroke="currentColor"
//                                             strokeWidth="4"
//                                         ></circle>
//                                         <path
//                                             className="opacity-75"
//                                             fill="currentColor"
//                                             d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16 8 8 0 008-8h-4l3 3 3-3h-4a8 8 0 01-8 8z"
//                                         ></path>
//                                     </svg>
//                                     Generating...
//                                 </>
//                             ) : (
//                                 <>
//                                     <RxLightningBolt className='text-2xl rotate-6' />
//                                     Generate
//                                 </>
//                             )}
//                         </button>

//                     </form>
//                     {questionData && (
//                         <InterviewQuestions data={questionData} />
//                     )}
//                 </div>
                
//             </div>
//         </div>
//     )
// }

// export default Generator


import React, { useState } from 'react';
import { RxLightningBolt } from "react-icons/rx";
import axios from 'axios';
import InterviewQuestions from './InterviewQuestions';
import { useForm, Controller } from 'react-hook-form';
import JobTitleSelect from '../components/JobTitleSelect';

const Generator = () => {
    const { handleSubmit, control, formState: { errors } } = useForm({
        defaultValues: { jobTitle: '', level: '', type: '', format: '', model: '' },
    });

    const [levelIsOpen, setLevelIsOpen] = useState(false);
    const [typeIsOpen, setTypeIsOpen] = useState(false);
    const [formatIsOpen, setFormatIsOpen] = useState(false);
    const [modelIsOpen, setModelIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const levelOptions = ["Entry-level", "Mid-level", "Senior", "Any"];
    const typeOptions = ["technical", "behavioral", "situational", "mixed"];
    const formatOptions = ['standard', 'mcq'];
    const modelOptions = ["Llama4 Scout", "Llama3.3 70B", "GPT OSS 120", "Kimi K2", "Deepseek R1"];
    const modelOptionsValues = {
        "Llama4 Scout": "meta-llama/llama-4-scout-17b-16e-instruct",
        "Llama3.3 70B": "llama-3.3-70b-versatile",
        "GPT OSS 120": "openai/gpt-oss-120b",
        "Kimi K2": "moonshotai/kimi-k2-instruct",
        "Deepseek R1": "deepseek-r1-distill-llama-70b"
    };

    const [questionData, setQuestionData] = useState(null);

    const capitalizeFirst = (str) => {
        if (!str) return '';
        return str[0].toUpperCase() + str.slice(1).toLowerCase();
    };

    const onSubmit = async (data) => {
        setIsLoading(true);
        console.log(data);

        const dataToPass = {
            "job_title": data.jobTitle,
            "seniority_level": data.level,
            "question_type": data.type,
            "question_format": data.format,
            "question_level": "medium",
            "num_questions": 10,
            "answer_length": "medium",
            "model": data.model
        };

        console.log(dataToPass);

        try {
            const response = await axios.post('http://localhost:8000/generate_questions', dataToPass);
            console.log("Python response : ", response);
            setQuestionData(response.data);
        } catch (err) {
            console.log("Error in generating the questions : ", err);
        }
        setIsLoading(false);
    };

    return (
        <div className='max-w-7xl mx-auto'>
            <div className='flex flex-col gap-2 items-center justify-center mt-8'>
                <h1 className='text-[45px] font-montserrat font-bold tracking-wider bg-gradient-to-r from-[#3c8dff] via-[#0b4bb1] to-[#040b80] bg-clip-text text-transparent'>Free Interview Questions Generator</h1>
                <p className='text-gray-800 text-[20px] opacity-85'>Get tailored interview questions for any job, skill level, or industry in seconds.</p>
            </div>
            <div className='p-5 mt-7 max-w-[1500px] mx-auto'>
                <div className='flex flex-col gap-12 p-6 w-full bg-white mx-auto rounded-2xl border border-[#e5e5e5] shadow-[0_4px_40px_rgba(11,75,177,0.2)] transition-shadow hover:shadow-[0_6px_40px_rgba(11,75,177,0.25)]'>
                    <form onSubmit={handleSubmit(onSubmit)} className='flex gap-3 w-full'>
                        <div className='flex-1 min-w-[150px]'>
                            <JobTitleSelect control={control} name="jobTitle" error={errors.jobTitle} />
                            {errors.jobTitle && <p className="text-red-500 text-xs mt-1">{errors.jobTitle.message}</p>}
                        </div>
                        <div className='flex-1 min-w-[150px]'>
                            <Controller
                                control={control}
                                name="level"
                                rules={{ required: 'Seniority level is required.' }}
                                render={({ field }) => (
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={() => setLevelIsOpen(!levelIsOpen)}
                                            className="w-full text-left transition-all duration-200 bg-[#edf2f6] px-6 py-4 rounded-lg hover:bg-[#e2e8f0]"
                                        >
                                            {field.value || 'Seniority Level'}
                                        </button>
                                        <svg className={`w-6 h-6 absolute right-3 top-4 text-gray-500 transform transition-transform duration-300 ${levelIsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        {levelIsOpen && (
                                            <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                                                {levelOptions.map((option) => (
                                                    <li
                                                        key={option}
                                                        onClick={() => {
                                                            setLevelIsOpen(false);
                                                            field.onChange(option);
                                                        }}
                                                        className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                                                    >
                                                        {option}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                )}
                            />
                            {errors.level && <p className="text-red-500 text-xs mt-1">{errors.level.message}</p>}
                        </div>
                        <div className='flex-1 min-w-[150px]'>
                            <Controller
                                control={control}
                                name="type"
                                rules={{ required: 'Question type is required.' }}
                                render={({ field }) => (
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={() => setTypeIsOpen(!typeIsOpen)}
                                            className="w-full text-left transition-all duration-200 bg-[#edf2f6] px-6 py-4 rounded-lg hover:bg-[#e2e8f0]"
                                        >
                                            {field.value ? capitalizeFirst(field.value) : 'Question type'}
                                        </button>
                                        <svg className={`w-6 h-6 absolute right-3 top-4 text-gray-500 transform transition-transform duration-300 ${typeIsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        {typeIsOpen && (
                                            <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                                                {typeOptions.map((option) => (
                                                    <li
                                                        key={option}
                                                        onClick={() => {
                                                            setTypeIsOpen(false);
                                                            field.onChange(option);
                                                        }}
                                                        className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                                                    >
                                                        {capitalizeFirst(option)}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                )}
                            />
                            {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type.message}</p>}
                        </div>
                        <div className='flex-1 min-w-[150px]'>
                            <Controller
                                control={control}
                                name="format"
                                rules={{ required: 'Question format is required.' }}
                                render={({ field }) => (
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={() => setFormatIsOpen(!formatIsOpen)}
                                            className="w-full text-left transition-all duration-200 bg-[#edf2f6] px-6 py-4 rounded-lg hover:bg-[#e2e8f0]"
                                        >
                                            {field.value ? capitalizeFirst(field.value) : 'Question format'}
                                        </button>
                                        <svg className={`w-6 h-6 absolute right-3 top-4 text-gray-500 transform transition-transform duration-300 ${formatIsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        {formatIsOpen && (
                                            <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                                                {formatOptions.map((option) => (
                                                    <li
                                                        key={option}
                                                        onClick={() => {
                                                            setFormatIsOpen(false);
                                                            field.onChange(option);
                                                        }}
                                                        className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                                                    >
                                                        {option === 'standard' && 'Standard'}
                                                        {option === 'mcq' && 'MCQ'}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                )}
                            />
                            {errors.format && <p className="text-red-500 text-xs mt-1">{errors.format.message}</p>}
                        </div>
                        <div className='flex-1 min-w-[150px]'>
                            <Controller
                                control={control}
                                name="model"
                                rules={{ required: 'Model is required.' }}
                                render={({ field }) => (
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={() => setModelIsOpen(!modelIsOpen)}
                                            className="w-full text-left transition-all duration-200 bg-[#edf2f6] px-6 py-4 rounded-lg hover:bg-[#e2e8f0]"
                                        >
                                            {Object.keys(modelOptionsValues).find(key => modelOptionsValues[key] === field.value) || 'Model'}
                                        </button>
                                        <svg className={`w-6 h-6 absolute right-3 top-4 text-gray-500 transform transition-transform duration-300 ${modelIsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        {modelIsOpen && (
                                            <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                                                {modelOptions.map((option) => (
                                                    <li
                                                        key={option}
                                                        onClick={() => {
                                                            setModelIsOpen(false);
                                                            field.onChange(modelOptionsValues[option]);
                                                        }}
                                                        className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                                                    >
                                                        {option}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                )}
                            />
                            {errors.model && <p className="text-red-500 text-xs mt-1">{errors.model.message}</p>}
                        </div>
                        <button
                            type="submit"
                            className='flex gap-3 max-h-9 bg-gradient-to-r from-[#1864c6] to-[#183ea3] text-white rounded-lg px-6 py-7 transition-all duration-300 font-poppins font-semibold items-center justify-center'
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16 8 8 0 008-8h-4l3 3 3-3h-4a8 8 0 01-8 8z"></path>
                                    </svg>
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <RxLightningBolt className='text-2xl rotate-6' />
                                    Generate
                                </>
                            )}
                        </button>
                    </form>
                    {questionData && (
                        <InterviewQuestions data={questionData} />
                    )}
                </div>
            </div>
        </div>
    );
};

export default Generator;