// import React, { useState } from "react";
// import { Controller } from "react-hook-form";
// import TextField from "@mui/material/TextField";
// import Autocomplete from "@mui/material/Autocomplete";
// import { JOB_TITLES } from "../jobTitles";

// export default function JobTitleSelect({ control, name }) {
//   const [error, setError] = useState("");

//   return (
//     <div className="w-full">
//       <Controller
//         name={name}
//         control={control}
//         render={({ field }) => (
//           <Autocomplete
//             options={JOB_TITLES}
//             value={field.value || ""}
//             freeSolo
//             onChange={(_, newValue) => {
//               const isValid =
//                 newValue &&
//                 JOB_TITLES.some(
//                   (title) => title.toLowerCase() === newValue.toLowerCase()
//                 );

//               if (!isValid && newValue) {
//                 setError("Please select a valid job title.");
//                 field.onChange(""); // reset value if invalid
//               } else {
//                 setError("");
//                 field.onChange(newValue || "");
//               }
//             }}
//             renderInput={(params) => (
//               <TextField
//                 {...params}
//                 variant="outlined"
//                 placeholder="Job Title"
//                 error={!!error}
//                 helperText={error}
//                 InputProps={{
//                   ...params.InputProps,
//                   className:
//                     "peer w-full bg-[#edf2f6] transition-all duration-300 rounded-lg px-6 py-4 text-slate-900 placeholder-transparent outline-none focus:outline-none focus:ring-1 focus:ring-[#c9d1d6] focus:bg-white hover:bg-[#e2e8f0]",
//                 }}
//                 InputLabelProps={{
//                   shrink: !!field.value,
//                   className: `absolute left-6 font-inter text-sm transition-all duration-200 ${
//                     field.value
//                       ? "top-1 text-xs font-bold text-black"
//                       : "top-4 text-base text-slate-700"
//                   }`,
//                 }}
//               />
//             )}
//           />
//         )}
//       />
//     </div>
//   );
// }

import React, { useState, useRef, useEffect } from "react";
import { Controller } from "react-hook-form";
import { JOB_TITLES } from "../jobTitles"; // Make sure this path is correct

export default function JobTitleSelect({ control, name, error }) {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [highlightedIndex, setHighlightedIndex] = useState(-1); // To track keyboard selection

    const wrapperRef = useRef(null);
    const listRef = useRef(null); // Ref for the dropdown list `<ul>`

    // Effect to handle clicking outside of the component to close the dropdown
    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [wrapperRef]);
    
    // Effect to scroll the highlighted item into view
    useEffect(() => {
        if (highlightedIndex > -1 && listRef.current) {
            const item = listRef.current.children[highlightedIndex];
            if (item) {
                item.scrollIntoView({
                    block: "nearest",
                    behavior: "smooth"
                });
            }
        }
    }, [highlightedIndex]);

    const filteredJobTitles = inputValue
        ? JOB_TITLES.filter(title =>
            title.toLowerCase().includes(inputValue.toLowerCase())
        )
        : JOB_TITLES;

    return (
        <div className="w-full" ref={wrapperRef}>
            <Controller
                name={name}
                control={control}
                rules={{
                    required: 'Job title is required.',
                    validate: value =>
                        JOB_TITLES.includes(value) || 'Please select a valid job title from the list.'
                }}
                render={({ field }) => {
                    useEffect(() => {
                        if (field.value) {
                            setInputValue(field.value);
                        } else {
                            setInputValue(""); // Clear input if form value is cleared
                        }
                    }, [field.value]);

                    const handleSelectOption = (option) => {
                        field.onChange(option);
                        setInputValue(option);
                        setIsOpen(false);
                        setHighlightedIndex(-1);
                    };
                    
                    const handleKeyDown = (e) => {
                        if (!isOpen) return;

                        switch (e.key) {
                            case "ArrowDown":
                                e.preventDefault(); // Prevent cursor from moving
                                setHighlightedIndex(prev => 
                                    prev < filteredJobTitles.length - 1 ? prev + 1 : 0
                                );
                                break;
                            case "ArrowUp":
                                e.preventDefault(); // Prevent cursor from moving
                                setHighlightedIndex(prev =>
                                    prev > 0 ? prev - 1 : filteredJobTitles.length - 1
                                );
                                break;
                            case "Enter":
                                e.preventDefault(); // Prevent form submission
                                if (highlightedIndex > -1) {
                                    handleSelectOption(filteredJobTitles[highlightedIndex]);
                                }
                                break;
                            case "Escape":
                                setIsOpen(false);
                                setHighlightedIndex(-1);
                                break;
                        }
                    };

                    return (
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Job Title"
                                className={`w-full text-left transition-all duration-200 bg-[#edf2f6] px-6 py-4 rounded-lg hover:bg-[#e2e8f0] focus:outline-none focus:ring-1 focus:ring-[#c9d1d6] focus:bg-white ${error ? 'ring-1 ring-red-500' : ''}`}
                                value={inputValue}
                                onFocus={() => setIsOpen(true)}
                                onChange={(e) => {
                                    setInputValue(e.target.value);
                                    field.onChange(e.target.value);
                                    setIsOpen(true);
                                    setHighlightedIndex(-1); // Reset highlight when typing
                                }}
                                onBlur={() => {
                                    if (!JOB_TITLES.includes(inputValue) && field.value) {
                                        setInputValue(field.value);
                                    }
                                    setTimeout(() => setIsOpen(false), 150);
                                }}
                                onKeyDown={handleKeyDown} // Attach the keydown handler
                            />

                            <svg className={`w-6 h-6 absolute right-3 top-4 text-gray-500 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>

                            {isOpen && (
                                <ul ref={listRef} className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                    {filteredJobTitles.length > 0 ? (
                                        filteredJobTitles.map((option, index) => (
                                            <li
                                                key={option}
                                                onMouseDown={() => handleSelectOption(option)}
                                                // Apply a highlight class if the index matches
                                                className={`px-4 py-2 cursor-pointer ${
                                                    index === highlightedIndex ? 'bg-blue-200' : 'hover:bg-blue-100'
                                                }`}
                                            >
                                                {option}
                                            </li>
                                        ))
                                    ) : (
                                        <li className="px-4 py-2 text-gray-500">No results found</li>
                                    )}
                                </ul>
                            )}
                        </div>
                    );
                }}
            />
        </div>
    );
}


// import React, { useState } from "react";
// import Select from "react-select";
// import { JOB_TITLES } from "../jobTitles";

// export default function JobTitleSelect({ onChange }) {
//   const [selectedJob, setSelectedJob] = useState(null);

//   const options = JOB_TITLES.map((title) => ({
//     value: title,
//     label: title,
//   }));

//   const handleChange = (option) => {
//     setSelectedJob(option);
//     onChange(option ? option.value : "");
//   };

//   return (
//     <div className="w-80">
//       <label className="block mb-2 font-medium">Job Title</label>
//       <Select
//         options={options}
//         value={selectedJob}
//         onChange={handleChange}
//         isClearable
//         isSearchable
//         placeholder="Select or type a job title..."
//       />
//     </div>
//   );
// }
