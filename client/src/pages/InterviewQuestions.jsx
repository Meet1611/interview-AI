// import React from 'react';

// const InterviewQuestions = () => {
//     // Ensure data exists before rendering
//     const data = {
//         "metadata": {
//             "job_title": "Data Scientist",
//             "seniority_level": "Senior",
//             "question_type": "technical",
//             "question_level": "hard",
//             "answer_length": "medium",
//             "num_questions": 3,
//             "model": "llama3-8b-8192",
//             "generated_at": "2025-08-01 00:41:37"
//         },
//         "questions": [
//             {
//                 "question": "1.  Design a scalable and efficient algorithm to identify clusters in a large dataset (10 million rows) with categorical and numerical features, considering the limitations of memory and computational resources. Assume the dataset is stored in a distributed file system, and you have access to a cluster of 100 nodes with 64 GB of RAM each.",
//                 "answer": "I would propose a hierarchical clustering approach using the k-means algorithm, leveraging the distributed computing capabilities of Apache Spark. I would first split the data into smaller chunks, process each chunk independently using Spark's parallel processing capabilities, and then merge the results to obtain the final cluster assignments. To mitigate memory constraints, I would use Spark's in-memory caching feature and optimize the number of iterations to minimize data transfer between nodes."
//             },
//             {
//                 "question": "2.  You are tasked with building a real-time predictive model to forecast customer churn for a large telecom company. The dataset contains historical customer behavior data, including call records, billing information, and demographic details. Design a system architecture to handle the high-volume data ingestion, model training, and real-time scoring, ensuring low latency and high accuracy.",
//                 "answer": "I would design a microservices-based architecture using Apache Kafka for data ingestion, Apache Spark for model training, and TensorFlow for real-time scoring. I would use Kafka's publish-subscribe model to distribute the data streams across multiple nodes, and Spark's parallel processing capabilities to train the model on the aggregated data. For real-time scoring, I would deploy a TensorFlow-based API using Docker and Kubernetes, and integrate it with the Kafka topic to receive and process incoming data streams."
//             },
//             {
//                 "question": "3.  You are given a dataset of customer purchase behavior, including product IDs, quantities, and timestamps. Design a SQL query to identify the top 10 most profitable products, considering both the revenue and the frequency of purchases. Assume the dataset is stored in a relational database management system (RDBMS) with a table schema of `customer_id`, `product_id`, `quantity`, and `timestamp`.",
//                 "answer": "I would use a combination of window functions and aggregate functions to solve this problem. The query would first group the data by product ID and calculate the total revenue and frequency of purchases for each product using the `SUM` and `COUNT` aggregate functions. Then, I would use the `ROW_NUMBER` window function to rank the products based on a composite score calculated as the product of revenue and frequency, and finally filter the top 10 results using a subquery."
//             }
//         ],
//         "file_info": "Saved to interview_questions_Data Scientist_Senior_technical_hard_20250801_004137.json"
//     }

//     if (!data || !data.questions) {
//         return <div className="text-center text-gray-500">No questions available</div>;
//     }

//     return (
//         <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg">
//             {/* Metadata Section */}
//             <div className="mb-8">
//                 <h1 className="text-3xl font-bold text-gray-800 mb-2">
//                     {data.metadata.job_title} ({data.metadata.seniority_level}) Interview Questions
//                 </h1>
//                 <p className="text-gray-600">
//                     Question Type: {data.metadata.question_type} | Level: {data.metadata.question_level}
//                 </p>
//                 <p className="text-gray-600">
//                     Generated: {new Date(data.metadata.generated_at).toLocaleString()}
//                 </p>
//             </div>

//             {/* Questions Section */}
//             <div className="space-y-6">
//                 {data.questions.map((item, index) => (
//                     <div key={index} className="p-6 bg-gray-50 rounded-lg border border-gray-200">
//                         <h2 className="text-xl font-semibold text-gray-800 mb-3">
//                             Question {index + 1}
//                         </h2>
//                         <p className="text-gray-700 mb-4">{item.question}</p>
//                         <h3 className="text-lg font-medium text-gray-800 mb-2">Answer:</h3>
//                         <p className="text-gray-600">{item.answer}</p>
//                     </div>
//                 ))}
//             </div>

//             {/* File Info */}
//             <div className="mt-8 text-gray-500 text-sm">
//                 File: {data.file_info}
//             </div>
//         </div>
//     );
// };

// export default InterviewQuestions;

// import React, { useState } from 'react';

// const InterviewQuestions = ({ data }) => {
//     const [showAnswers, setShowAnswers] = useState(false);

//     if (!data || !data.questions) {
//         return <div className="text-center text-gray-500">No questions available</div>;
//     }

//     return (
//         <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl">
//             {/* Metadata Section */}
//             <div className="mb-8">
//                 <h1 className="text-3xl font-bold text-gray-800 mb-2">
//                     {data.metadata.job_title} ({data.metadata.seniority_level}) Interview Questions
//                 </h1>
//                 <p className="text-gray-600">
//                     Question Type: {data.metadata.question_type} | Level: {data.metadata.question_level}
//                 </p>
//                 <p className="text-gray-600">
//                     Generated: {new Date(data.metadata.generated_at).toLocaleString()}
//                 </p>
//                 <div className="mt-4 flex items-center">
//                     <label className="flex items-center cursor-pointer">
//                         <div className="relative">
//                             <input
//                                 type="checkbox"
//                                 className="sr-only"
//                                 checked={showAnswers}
//                                 onChange={() => setShowAnswers(!showAnswers)}
//                             />
//                             <div className={`block w-14 h-8 rounded-full transition duration-200 ${showAnswers ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
//                             <div className={`absolute left-1 top-1 w-6 h-6 bg-white rounded-full transition-transform duration-200 ${showAnswers ? 'transform translate-x-6' : ''}`}></div>
//                         </div>
//                         <span className="ml-3 text-gray-700 font-medium">
//                             {showAnswers ? 'Hide Answers' : 'Show Answers'}
//                         </span>
//                     </label>
//                 </div>
//             </div>

//             {/* Questions Section */}
//             <div className="space-y-6">
//                 {data.questions.map((item, index) => (
//                     <div
//                         key={index}
//                         className="p-6 bg-gray-50 rounded-lg border border-gray-200 shadow-md hover:shadow-lg transition duration-200"
//                     >
//                         <h2 className="text-xl font-semibold text-gray-800 mb-3">
//                             Question {index + 1}
//                         </h2>
//                         <p className="text-gray-700 mb-4">{item.question}</p>
//                         <div
//                             className={`overflow-hidden transition-all duration-300 ease-in-out ${
//                                 showAnswers ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
//                             }`}
//                         >
//                             <h3 className="text-lg font-medium text-gray-800 mb-2">Answer:</h3>
//                             <p className="text-gray-600 bg-gray-100 p-4 rounded-md">{item.answer}</p>
//                         </div>
//                     </div>
//                 ))}
//             </div>

//             {/* File Info */}
//             <div className="mt-8 text-gray-500 text-sm">
//                 File: {data.file_info}
//             </div>
//         </div>
//     );
// };

// export default InterviewQuestions;

import React, { useState, useEffect, useRef } from 'react';
import copy from 'copy-to-clipboard'; // Import the copy-to-clipboard library
import html2canvas from 'html2canvas';
import { jsPDF } from 'jsPDF';
import * as XLSX from 'xlsx';

const InterviewQuestions = ({ data }) => {
    const [openQuestions, setOpenQuestions] = useState({});
    // New state to manage feedback for copy actions
    const [copiedStatus, setCopiedStatus] = useState({ all: false, individual: {} });
    const [isCopied, setIsCopied] = useState(false);
    const printRef = useRef(null);

    // const data = {
    //     "metadata": {
    //         "job_title": "ML Ops ",
    //         "seniority_level": "Entry-level",
    //         "question_type": "behavioral",
    //         "question_level": "hard",
    //         "answer_length": "short",
    //         "num_questions": 10,
    //         "model": "llama3-8b-8192",
    //         "generated_at": "2025-08-05 16:02:53"
    //     },
    //     "questions": [
    //         {
    //             "question": "1.  Can you describe a situation where you had to troubleshoot a complex issue in a machine learning pipeline? What steps did you take to resolve it?",
    //             "answer": "I identified the problem by analyzing logs and collaborating with the data science team. I then worked with the engineering team to implement a temporary fix and conducted a root cause analysis to prevent similar issues in the future."
    //         },
    //         {
    //             "question": "2.  How do you prioritize tasks when working on multiple projects with tight deadlines? Can you give an example of a time when you managed to meet all deadlines?",
    //             "answer": "I prioritize tasks based on urgency and impact. In a recent project, I managed to meet all deadlines by breaking down large tasks into smaller ones, delegating to team members, and maintaining open communication with stakeholders."
    //         },
    //         {
    //             "question": "3.  How do you handle conflicting priorities from different stakeholders in a project? Can you describe a situation where you successfully managed conflicting priorities?",
    //             "answer": "I prioritize stakeholders' needs by understanding their goals and requirements. In a recent project, I managed conflicting priorities by negotiating with stakeholders, setting clear expectations, and communicating regularly to ensure everyone was aligned."
    //         },
    //         {
    //             "question": "4.  Can you describe a time when you had to explain a complex technical concept to a non-technical person? How did you approach the situation?",
    //             "answer": "I used analogies and visual aids to simplify the concept. In a recent presentation, I explained a machine learning algorithm to a business stakeholder by comparing it to a recommendation system used in e-commerce."
    //         },
    //         {
    //             "question": "5.  How do you handle a team member who is struggling with their workload or is not meeting expectations? Can you describe a situation where you helped a team member improve their performance?",
    //             "answer": "I address the issue by having an open conversation with the team member, identifying the root cause, and providing constructive feedback and guidance. In a recent situation, I helped a team member improve their performance by providing additional training and regular check-ins."
    //         },
    //         {
    //             "question": "6.  Can you describe a situation where you had to make a difficult decision with limited information? What was the outcome, and what did you learn from the experience?",
    //             "answer": "I gathered as much information as possible, weighed the pros and cons, and made a decision. In a recent situation, I had to decide on a machine learning model architecture with limited data. The outcome was successful, and I learned to trust my instincts and prioritize experimentation over perfection."
    //         },
    //         {
    //             "question": "7.  How do you stay up-to-date with the latest advancements in machine learning and ML Ops? Can you describe a recent innovation you've implemented in your work?",
    //             "answer": "I follow industry leaders and blogs, attend conferences, and participate in online forums. In a recent project, I implemented a new feature using a recently released library, which improved model performance and reduced training time."
    //         },
    //         {
    //             "question": "8.  Can you describe a situation where you had to collaborate with a team member who had a different work style or perspective? How did you adapt and what was the outcome?",
    //             "answer": "I acknowledged and respected the team member's perspective, and we found common ground by focusing on shared goals. In a recent project, I collaborated with a team member who had a different approach to problem-solving. We adapted to each other's styles and delivered a successful outcome."
    //         },
    //         {
    //             "question": "9.  How do you handle a situation where a project is not meeting its expected outcomes? Can you describe a time when you had to pivot a project?",
    //             "answer": "I analyze the issue, identify the root cause, and work with the team to develop a plan to address it. In a recent project, we realized that our model was not generalizing well. We pivoted to a different approach, which improved model performance and met the project goals."
    //         },
    //         {
    //             "question": "10.  Can you describe a situation where you had to communicate complex technical results to a business stakeholder? What was the outcome, and what did you learn from the experience?",
    //             "answer": "I focused on the business impact and used visual aids to simplify the results. In a recent presentation, I communicated complex technical results to a business stakeholder, who was impressed with the insights and requested additional analysis."
    //         }
    //     ]
    // }

    useEffect(() => {
        setOpenQuestions({});
        setCopiedStatus({ all: false, individual: {} });
    }, [data]);

    if (!data || !data.questions || data.questions.length === 0) {
        return <div className="text-center text-gray-500">No questions available</div>;
    }

    // --- Toggle Logic for Accordion ---
    const toggleQuestion = (index) => {
        setOpenQuestions(prevState => ({ ...prevState, [index]: !prevState[index] }));
    };

    const allQuestionsOpen = Object.keys(openQuestions).length === data.questions.length && Object.values(openQuestions).every(Boolean);

    const toggleAllQuestions = () => {
        if (allQuestionsOpen) {
            setOpenQuestions({});
        } else {
            const allOpen = {};
            data.questions.forEach((_, index) => { allOpen[index] = true; });
            setOpenQuestions(allOpen);
        }
    };

    // --- New Copy Logic ---

    // Function to handle showing "Copied!" message and hiding it after a delay
    const handleCopiedMessage = (key, type = 'individual') => {
        if (type === 'all') {
            setCopiedStatus({ ...copiedStatus, all: true });
            setTimeout(() => setCopiedStatus(prev => ({ ...prev, all: false })), 2000);
        } else {
            setCopiedStatus(prev => ({ ...prev, individual: { ...prev.individual, [key]: true } }));
            setTimeout(() => setCopiedStatus(prev => ({ ...prev, individual: { ...prev.individual, [key]: false } })), 2000);
        }
    };

    // Copies an individual question and answer
    const copyIndividual = (item, index) => {
        const optionsString = Object.entries(item.options)
            .sort(([a], [b]) => a.localeCompare(b)) // ensure alphabetical order
            .map(([key, value]) => `${key}. ${value}`)
            .join('\n');
        const textToCopy = data.metadata.question_format === 'standard' ? `Question: ${item.question}\n\nAnswer: ${item.answer}` : `Question: ${item.question}\n\nOptions:\n${optionsString}\n\nCorrect Option: ${item.correct_option}\n\nExplanation: ${item.correct_answer}`;
        copy(textToCopy);
        handleCopiedMessage(index, 'individual');
    };

    const optionsString = (item) => {
        return Object.entries(item.options)
            .sort(([a], [b]) => a.localeCompare(b)) // ensure alphabetical order
            .map(([key, value]) => `${key}. ${value}`)
            .join('\n');
    }

    // Copies all questions and answers
    const copyAll = () => {
        const allText = data.questions.map((item, index) => (
            data.metadata.question_format === 'standard' ? `Question ${index + 1}: ${item.question}\n\nAnswer: ${item.answer}` : `Question ${index + 1}: ${item.question}\n\nOptions:\n${optionsString(item)}\n\nCorrect Option: ${item.correct_option}\n\nExplanation: ${item.correct_answer}`
        )).join('\n\n---\n\n');
        copy(allText);
        handleCopiedMessage('all', 'all');
    };

    const handleCopyAll = () => {
        // ... your logic to format and copy text ...
        const allText = data.questions.map((item, index) => (
            data.metadata.question_format === 'standard' ? `Question ${index + 1}: ${item.question}\n\nAnswer: ${item.answer}` : `Question ${index + 1}: ${item.question}\n\nOptions:\n${optionsString(item)}\n\nCorrect Option: ${item.correct_option}\n\nExplanation: ${item.correct_answer}`
        )).join('\n\n----------\n\n');
        const success = copy(allText);
        if (success) {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
        }
    };

    const handleDownloadPdf = async () => {
        const element = printRef.current;
        if (!element) {
            return;
        }

        // Add the class to activate the "print-friendly" CSS rules
        element.classList.add('pdf-export-mode');

        try {
            // --- 1. CAPTURE THE CONTENT ---
            const canvas = await html2canvas(element, {
                scale: 2, // Higher scale improves text clarity
                logging: false,
                useCORS: true,
            });
            const imgData = canvas.toDataURL('image/png');

            // --- 2. SETUP THE PDF ---
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'pt', // Use points as the standard unit
                format: 'a4',
            });

            // --- 3. CALCULATE DIMENSIONS ---
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfPageHeight = pdf.internal.pageSize.getHeight();

            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;

            // Calculate the aspect ratio to scale the image correctly
            const ratio = canvasHeight / canvasWidth;
            const totalImgHeight = pdfWidth * ratio; // Total height of the image when scaled to the PDF's width

            // --- 4. THE CORRECTED MULTI-PAGE LOGIC ---
            // Calculate how many pages are needed
            const totalPages = Math.ceil(totalImgHeight / pdfPageHeight);

            // Use a for loop for clear, sequential page generation
            for (let i = 0; i < totalPages; i++) {
                // Add a new page for every page *after* the first one
                if (i > 0) {
                    pdf.addPage();
                }

                // Calculate the correct vertical offset for the image on each page
                const position = -(i * pdfPageHeight);

                // Add the *same* tall image to each page, but shift it up
                pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, totalImgHeight);
            }

            pdf.save('interview-questions.pdf');

        } catch (err) {
            console.error("Error generating PDF:", err);
            alert("There was an error creating the PDF. Please try again.");
        } finally {
            // --- 5. CRITICAL CLEANUP ---
            // Always remove the class to restore the original UI
            element.classList.remove('pdf-export-mode');
        }
    };

    const handleDownloadExcel = () => {
        // 1. --- PREPARE THE DATA ---
        const worksheetData = [
            ["Job Title", data.metadata.job_title],
            ["Seniority", data.metadata.seniority_level],
            ["Question Type", data.metadata.question_type],
            ["Question Format", data.metadata.question_format],
            [], // Blank row for spacing
            data.metadata.question_format === "standard"
                ? ["Question", "Answer"]
                : ["Question", "Options", "Correct Option", "Correct Answer"] // headers for MCQ
        ];

        // 2. --- ADD QUESTIONS ---
        data.questions.forEach(item => {
            if (data.metadata.question_format === "standard") {
                // Standard format (Question & Answer)
                worksheetData.push([item.question, item.answer]);
            } else {
                // MCQ format
                const optionsString = Object.entries(item.options)
                    .sort(([a], [b]) => a.localeCompare(b))
                    .map(([key, value]) => `${key}. ${value}`)
                    .join("\n"); // newline-separated options for readability

                worksheetData.push([
                    item.question,
                    optionsString,
                    item.correct_option,
                    item.correct_answer
                ]);
            }
        });

        // 3. --- CREATE WORKSHEET AND WORKBOOK ---
        const ws = XLSX.utils.aoa_to_sheet(worksheetData);

        // 4. --- SET COLUMN WIDTHS ---
        ws['!cols'] = data.metadata.question_format === "standard"
            ? [
                { wch: 80 }, // Question column
                { wch: 80 }  // Answer column
            ]
            : [
                { wch: 80 }, // Question
                { wch: 50 }, // Options
                { wch: 20 }, // Correct Option
                { wch: 50 }  // Correct Answer
            ];

        // 5. --- CREATE AND DOWNLOAD THE FILE ---
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Interview Questions");
        XLSX.writeFile(wb, "Interview-Questions.xlsx");
    };


    return (
        <div ref={printRef} className="max-w-4xl mx-auto p-6 sm:p-8">
            {/* --- Metadata and Global Controls --- */}
            <div className="mb-8">
                <div className='flex justify-between'>
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
                        {data.metadata.job_title} ({data.metadata.seniority_level}) Interview Questions
                    </h1>
                    <div className='no-print flex items-center gap-3'>
                        <button
                            onClick={handleDownloadExcel}
                            title="Download as Excel (.xlsx)"
                            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-100 transition-colors duration-200 shadow-sm"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd"></path></svg>
                            <span className='text-[15px]'>Excel</span>
                        </button>
                        <button
                            onClick={handleDownloadPdf}
                            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-100 transition-colors duration-200 shadow-sm"
                        >
                            <svg
                                className="w-5 h-[22px] text-gray-700"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"
                                />
                            </svg>
                            {/* <span>Download</span> */}
                        </button>
                    </div>

                </div>
                <div className="flex flex-wrap gap-x-4 text-gray-600">
                    <span><strong>Type:</strong> {data.metadata.question_type}</span>
                    <span><strong>Level:</strong> {data.metadata.question_level}</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                    Generated: {new Date(data.metadata.generated_at).toLocaleString()}
                </p>
                {/* --- Main Controls: Expand/Collapse and Copy All --- */}
                <div className="no-print mt-6 flex items-center justify-between">
                    <label className="flex items-center cursor-pointer">
                        <div className="relative">
                            <input type="checkbox" className="sr-only" checked={allQuestionsOpen} onChange={toggleAllQuestions} />
                            <div className={`block w-14 h-8 rounded-full transition duration-300 ${allQuestionsOpen ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                            <div className={`absolute left-1 top-1 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${allQuestionsOpen ? 'translate-x-6' : ''}`}></div>
                        </div>
                        <span className="ml-3 text-gray-700 font-medium">{allQuestionsOpen ? 'Collapse All' : 'Expand All'}</span>
                    </label>
                    {/* --- Copy All Button --- */}
                    <div className="relative">
                        {/* <button
                            onClick={copyAll}
                            className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                            Copy All
                        </button>
                        {copiedStatus.all && <span className="absolute -right-20 top-1/2 -translate-y-1/2 text-sm text-green-600 font-semibold transition-opacity duration-300">Copied!</span>} */}
                        <button
                            onClick={handleCopyAll}
                            disabled={isCopied}
                            className={`flex items-center justify-center w-36 h-11 px-4 py-2 rounded-lg font-semibold text-white transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 ${isCopied
                                ? 'bg-green-600 hover:bg-green-700 focus:ring-green-500 cursor-not-allowed'
                                : 'bg-gray-800 hover:bg-gray-900 focus:ring-gray-700'
                                }`}
                        >
                            {isCopied ? (
                                // --- State after copying ---
                                <>
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                    <span>Copied!</span>
                                </>
                            ) : (
                                // --- Initial state before copying ---
                                <>
                                    <svg className="w-5 h-5 text-white mr-2 group-hover:text-slate-700 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                    <span>Copy All</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* --- Questions Section --- */}
            <div className="space-y-4">
                {data.questions.map((item, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                        {/* --- Question Header with Toggle --- */}
                        <div className="p-5 flex justify-between items-start gap-4">
                            <button onClick={() => toggleQuestion(index)} className="flex-grow text-left">
                                <h2 className="text-lg font-semibold text-gray-800">{index + 1}. {item.question}</h2>
                                {data.metadata.question_format === 'mcq' && (
                                    <div className="flex flex-col gap-x-4 text-gray-600">
                                        {/* <span className='font-bold'>Options:</span>  */}
                                        {Object.entries(item.options)
                                            .sort(([a], [b]) => a.localeCompare(b)) // Sort keys alphabetically
                                            .map(([key, value]) => (
                                                <div key={key} className="text-md mb-1">
                                                    {key}. {value}
                                                </div>
                                            ))}
                                    </div>
                                )}
                            </button>
                            {/* --- Individual Copy Button --- */}
                            <div className="no-print relative flex-shrink-0">
                                <button onClick={() => copyIndividual(item, index)} title="Copy question and answer">
                                    {copiedStatus.individual[index] ? (
                                        // <span className="text-green-600 font-semibold">Copied!</span>
                                        <svg
                                            className="w-6 h-6 text-green-500 hover:text-green-600"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M5 13l4 4L19 7"
                                            ></path>
                                        </svg>
                                    ) : (
                                        <svg className="w-6 h-6 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                                    )}
                                </button>
                            </div>
                            <button onClick={() => toggleQuestion(index)}>
                                <svg className={`w-6 h-6 text-gray-500 transform transition-transform duration-300 ${openQuestions[index] ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </button>
                        </div>
                        {/* --- Answer Section (Collapsible) --- */}
                        <div className={`collapsible-content overflow-hidden transition-all duration-500 ease-in-out ${openQuestions[index] ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                            <div className="px-5 pb-5">
                                <div className="border-t border-gray-200 pt-4">
                                    {data.metadata.question_format === 'mcq' && (
                                        <div className="flex flex-wrap gap-x-4 text-gray-600">
                                            <span className='text-md font-bold text-gray-700'>Correct Option: {item.correct_option}</span>
                                        </div>
                                    )}
                                    <h3 className="text-md font-semibold text-gray-700 mb-2">{data.metadata.question_format === 'standard' ? 'Answer' : 'Explanation:'}</h3>
                                    <p className="text-gray-600 bg-gray-50 p-4 rounded-md border">{(data.metadata.question_format === 'standard' ? item.answer : item.correct_answer) || item.answer}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* --- File Info --- */}
            <div className="mt-10 text-center text-gray-500 text-xs">File: {data.file_info}</div>
        </div>
    );
};

export default InterviewQuestions;