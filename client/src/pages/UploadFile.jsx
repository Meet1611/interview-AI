import React, { useCallback, useRef, useState } from 'react'
import upload from '../assets/upload.jpg';
import { Controller, useForm } from 'react-hook-form';
import JobTitleSelect from '../components/JobTitleSelect';
import { RxLightningBolt } from "react-icons/rx";
import axios from 'axios';
import InterviewQuestions from './InterviewQuestions';
import { FileText, Trash2 } from 'lucide-react';

const UploadFile = () => {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);
    const [uploadedFile, setUploadedFile] = useState(null); // Store File object and metadata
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
        console.log("Form Data:", data);
        console.log("Uploaded File:", uploadedFile);

        // --- MODIFICATION START ---
        // Create a FormData object
        const formData = new FormData();

        // Append each field to the FormData object
        // The key names MUST match what the FastAPI endpoint expects
        formData.append('file', uploadedFile.file);
        formData.append('job_title', data.jobTitle);
        formData.append('seniority_level', data.level);
        formData.append('document_type', "Assignment"); // Hardcoded as in your original code
        formData.append('question_type', data.type);
        formData.append('question_level', "medium");     // Hardcoded
        formData.append('num_questions', 10);             // Hardcoded
        formData.append('answer_length', "medium");     // Hardcoded
        formData.append('model', data.model);

        // Optional: Log FormData contents to verify
        for (let [key, value] of formData.entries()) {
            console.log(`${key}:`, value);
        }

        try {
            // Send the FormData object directly. Axios will set the correct
            // 'Content-Type: multipart/form-data' header with the boundary.
            const response = await axios.post('http://localhost:8000/generate-questions-from-document', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            console.log("Python response : ", response);
            setQuestionData(response.data);
        } catch (err) {
            console.log("Error in generating the questions : ", err);
            // More detailed error logging for 422 errors
            if (err.response && err.response.status === 422) {
                console.error("Validation Error Details:", err.response.data.detail);
            }
        }
        // --- MODIFICATION END ---

        setIsLoading(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files[0];
        if (!droppedFile) {
            // toast.error("No file dropped.", { position: "top-center", autoClose: 1500 });
            return;
        }
        handleFileUpload(droppedFile);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
            toast.error("File size exceeds 5MB limit.", { position: "top-center", autoClose: 1500 });
            return;
        }
        handleFileUpload(file);
        console.log();

    };

    const handleDelete = () => {
        setUploadedFile(null);
        setSelectedCategories([]);
        setSelectedModel('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleModelSelect = (model) => {
        setSelectedModel(model);
        setIsDropdownOpen(false);
    };

    const handleFileUpload = useCallback((file) => {
        const fileInfo = {
            id: Date.now(),
            name: file.name,
            size: (file.size / 1024).toFixed(2) + ' KB',
            lastModified: new Date(file.lastModified).toLocaleDateString()
        };
        setUploadedFile({ file, info: fileInfo });
        console.log(file.name);
    }, []);

    const handleCancel = () => {
        setUploadedFile(null);
    }

    return (
        <div className='max-w-7xl mx-auto flex justify-center items-center'>
            {!uploadedFile ? (
                <div className='mx-auto'>
                    <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">
                        📤 Upload Your File
                    </h3>
                    <div className="w-[500px] bg-white rounded-lg p-6 shadow-lg border border-gray-200">
                        <div
                            className={`flex flex-col items-center gap-4 rounded-lg border-2 border-dashed ${isDragging
                                ? "border-[#0c7ff2] bg-blue-50"
                                : "border-gray-300 bg-gray-50"
                                } px-6 py-8`}
                            onDrop={handleDrop}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                        >
                            <img src={upload} alt="upload" className="w-10" />
                            <p className="text-gray-700 text-sm">Drag & Drop your file here</p>
                            <p className="text-gray-500 text-xs">or click to select from your computer</p>
                            <button
                                className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-[#0c7ff2] text-white text-sm font-medium hover:bg-[#0a6cd6] transition-colors"
                                onClick={() => fileInputRef.current.click()}
                            >
                                Browse File
                            </button>
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                onChange={handleFileSelect}
                            />
                        </div>
                    </div>
                </div>) : (
                <div className='flex flex-col justify-center items-center'>
                    <div className="w-[500px] bg-white rounded-lg p-4 shadow-md border border-gray-200 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                                <FileText className="w-6 h-6" />
                            </div>


                            <div>
                                <h1 className="text-base font-semibold text-gray-800">Uploaded File</h1>
                                <p className="text-sm text-gray-600 truncate max-w-[300px]">
                                    {uploadedFile.info.name}
                                </p>
                            </div>
                        </div>

                        <button
                            className="ml-4 px-3 py-2 text-red-600 text-sm rounded-md transition-colors"
                            onClick={handleCancel}
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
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
            )}
        </div>

    )
}

export default UploadFile