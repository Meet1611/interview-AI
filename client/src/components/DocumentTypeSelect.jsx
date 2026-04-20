import React, { useState, useRef, useEffect } from "react";
import { Controller } from "react-hook-form";
import { DOCUMENT_TYPES } from "../documentTypes"; // Make sure this path is correct

export default function DocumentTypeSelect({ control, name, error }) {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    const wrapperRef = useRef(null);
    const listRef = useRef(null);

    // Close dropdown when clicking outside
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
    }, []);

    // Scroll highlighted item into view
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

    const filteredTypes = inputValue
        ? DOCUMENT_TYPES.filter(type =>
            type.toLowerCase().includes(inputValue.toLowerCase())
        )
        : DOCUMENT_TYPES;

    return (
        <div className="w-full" ref={wrapperRef}>
            <Controller
                name={name}
                control={control}
                rules={{
                    required: 'Document type is required.',
                    validate: value =>
                        DOCUMENT_TYPES.includes(value) || 'Please select a valid document type from the list.'
                }}
                render={({ field }) => {
                    useEffect(() => {
                        if (field.value) {
                            setInputValue(field.value);
                        } else {
                            setInputValue("");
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
                                e.preventDefault();
                                setHighlightedIndex(prev =>
                                    prev < filteredTypes.length - 1 ? prev + 1 : 0
                                );
                                break;
                            case "ArrowUp":
                                e.preventDefault();
                                setHighlightedIndex(prev =>
                                    prev > 0 ? prev - 1 : filteredTypes.length - 1
                                );
                                break;
                            case "Enter":
                                e.preventDefault();
                                if (highlightedIndex > -1) {
                                    handleSelectOption(filteredTypes[highlightedIndex]);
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
                                placeholder="Document Type"
                                className={`w-full text-left transition-all duration-200 bg-[#edf2f6] px-6 py-4 rounded-lg hover:bg-[#e2e8f0] focus:outline-none focus:ring-1 focus:ring-[#c9d1d6] focus:bg-white ${error ? 'ring-1 ring-red-500' : ''}`}
                                value={inputValue}
                                onFocus={() => setIsOpen(true)}
                                onChange={(e) => {
                                    setInputValue(e.target.value);
                                    field.onChange(e.target.value);
                                    setIsOpen(true);
                                    setHighlightedIndex(-1);
                                }}
                                onBlur={() => {
                                    if (!DOCUMENT_TYPES.includes(inputValue) && field.value) {
                                        setInputValue(field.value);
                                    }
                                    setTimeout(() => setIsOpen(false), 150);
                                }}
                                onKeyDown={handleKeyDown}
                            />

                            <svg className={`w-6 h-6 absolute right-3 top-4 text-gray-500 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>

                            {isOpen && (
                                <ul ref={listRef} className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                    {filteredTypes.length > 0 ? (
                                        filteredTypes.map((option, index) => (
                                            <li
                                                key={option}
                                                onMouseDown={() => handleSelectOption(option)}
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
