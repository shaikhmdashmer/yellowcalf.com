'use client';
import React, { useState, useEffect } from 'react';

export default function IndustryList() {
    // State for each dropdown and results
    const [courseLevels, setCourseLevels] = useState([]);
    const [filteredCourseLevels, setFilteredCourseLevels] = useState([]);
    const [selectedCourseLevel, setSelectedCourseLevel] = useState(null);
    const [courseLevelSearch, setCourseLevelSearch] = useState('');

    const [categories, setCategories] = useState([]);
    const [filteredCategories, setFilteredCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [categorySearch, setCategorySearch] = useState('');

    const [specializations, setSpecializations] = useState([]);
    const [filteredSpecializations, setFilteredSpecializations] = useState([]);
    const [selectedSpecialization, setSelectedSpecialization] = useState(null);
    const [specializationSearch, setSpecializationSearch] = useState('');

    const [specializationDetails, setSpecializationDetails] = useState(null);
    console.log("specializationDetails",specializationDetails);
    
    const [error, setError] = useState(null);

    // Dropdown state to track open/closed status
    const [isCourseLevelOpen, setIsCourseLevelOpen] = useState(false);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [isSpecializationOpen, setIsSpecializationOpen] = useState(false);

    // Fetch Course Levels
    useEffect(() => {
        const fetchCourseLevels = async () => {
            try {
                const response = await fetch('https://directory.edsys.in:3022/api/directories/industries-dropdown');
                const data = await response.json();

                // Ensure data is an array
                const courseLevelArray = Array.isArray(data) ? data :
                    (data.data && Array.isArray(data.data) ? data.data :
                        (data.results && Array.isArray(data.results) ? data.results : []));

                setCourseLevels(courseLevelArray);
                setFilteredCourseLevels(courseLevelArray);
                setError(null);
            } catch (error) {
                console.error('Failed to fetch course levels:', error);
                setError(error.message);
                setCourseLevels([]);
                setFilteredCourseLevels([]);
            }
        };

        fetchCourseLevels();
    }, []);

    // Fetch Categories when Course Level is selected
    useEffect(() => {
        const fetchCategories = async () => {
            if (!selectedCourseLevel) {
                setCategories([]);
                setFilteredCategories([]);
                return;
            }

            try {
                const response = await fetch(`https://directory.edsys.in:3022/api/directories/industries-dropdown?industry_id=${selectedCourseLevel}&type=course`);
                // const response = await fetch(`https://directory.edsys.in:3022/api/directories/industries-dropdown?type=course&industry_id=435`);
                const data = await response.json();

                // Ensure data is an array
                const categoryArray = Array.isArray(data) ? data :
                    (data.data && Array.isArray(data.data) ? data.data :
                        (data.results && Array.isArray(data.results) ? data.results : []));

                setCategories(categoryArray);
                setFilteredCategories(categoryArray);
                // Reset dependent states
                setSelectedCategory(null);
                setSpecializations([]);
                setFilteredSpecializations([]);
                setSelectedSpecialization(null);
                setSpecializationDetails(null);
            } catch (error) {
                console.error('Failed to fetch categories:', error);
                setCategories([]);
                setFilteredCategories([]);
            }
        };

        fetchCategories();
    }, [selectedCourseLevel]);

    // Fetch Specializations when Category is selected
    useEffect(() => {
        const fetchSpecializations = async () => {
            if (!selectedCourseLevel || !selectedCategory) {
                setSpecializations([]);
                setFilteredSpecializations([]);
                return;
            }

            try {
                // const response = await fetch(`https://directory.edsys.in:3022/api/directories/industries-dropdown?type=category&course_id=${selectedCourseLevel}&industry_id=${selectedCategory}`);
                const response = await fetch(`https://directory.edsys.in:3022/api/directories/industries-dropdown?industry_id=${selectedCourseLevel}&type=category&course_id=${selectedCategory}`);
                                         
                const data = await response.json();

                // Ensure data is an array
                const specializationArray = Array.isArray(data) ? data :
                    (data.data && Array.isArray(data.data) ? data.data :
                        (data.results && Array.isArray(data.results) ? data.results : []));

                setSpecializations(specializationArray);
                setFilteredSpecializations(specializationArray);
                // Reset dependent states
                setSelectedSpecialization(null);
                setSpecializationDetails(null);
            } catch (error) {
                console.error('Failed to fetch specializations:', error);
                setSpecializations([]);
                setFilteredSpecializations([]);
            }
        };

        fetchSpecializations();
    }, [selectedCourseLevel, selectedCategory]);

    // Fetch Specialization Details when Specialization is selected
    useEffect(() => {
        const fetchSpecializationDetails = async () => {
            if (!selectedSpecialization) {
                setSpecializationDetails(null);
                return;
            }

            try {
                // const response = await fetch(`https://directory.edsys.in:3022/api/directories/specialization-dropdown?specialization_id=${selectedSpecialization}`);
                const response = await fetch(`https://directory.edsys.in:3022/api/directories/industries-dropdown?industry_id=${selectedCourseLevel}&course_id=${selectedCategory}&category_id=${selectedSpecialization}&type=specialization`);
                const data = await response.json();
                setSpecializationDetails(data.data[0]);
            } catch (error) {
                console.error('Failed to fetch specialization details:', error);
                setSpecializationDetails(null);
            }
        };

        fetchSpecializationDetails();
    }, [selectedSpecialization]);

    // Search and filter functions
    const handleCourseLevelSearch = (search) => {
        setCourseLevelSearch(search);
        const filtered = courseLevels.filter(level =>
            level.name.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredCourseLevels(filtered);
    };

    const handleCategorySearch = (search) => {
        setCategorySearch(search);
        const filtered = categories.filter(category =>
            category.name.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredCategories(filtered);
    };

    const handleSpecializationSearch = (search) => {
        setSpecializationSearch(search);
        const filtered = specializations.filter(specialization =>
            specialization.name.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredSpecializations(filtered);
    };

    // Select and close dropdown functions
    const selectCourseLevel = (level) => {
        setSelectedCourseLevel(level.id);
        setCourseLevelSearch('');
        setIsCourseLevelOpen(false);
    };

    const selectCategory = (category) => {
        setSelectedCategory(category.id);
        setCategorySearch('');
        setIsCategoryOpen(false);
    };

    const selectSpecialization = (specialization) => {
        setSelectedSpecialization(specialization.id);
        setSpecializationSearch('');
        setIsSpecializationOpen(false);
    };

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            // Add logic to close dropdowns when clicking outside
            if (!event.target.closest('.course-level-dropdown')) {
                setIsCourseLevelOpen(false);
            }
            if (!event.target.closest('.category-dropdown')) {
                setIsCategoryOpen(false);
            }
            if (!event.target.closest('.specialization-dropdown')) {
                setIsSpecializationOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Render error message if there's an error
    if (error) {
        return (
            <div className="container mx-auto p-4">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="innerpage-herosection relative isolate bg-white lg:pb-[50px] pt-[80px] lg:pt-[128px] shadow-[0px_0px_150px_rgba(0,0,0,0.1)] z-[3]">
                <div className="block absolute top-0 right-0 bottom-0 left-0 overflow-hidden z-[-1]">
                    <div aria-hidden="true" className="absolute inset-x-0 -top-3 bottom-0 -z-10 transform-gpu overflow-hidden px-36 blur-3xl">
                        <div
                            style={{
                                clipPath:
                                    'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                            }}
                            className="mx-auto aspect-1155/678 w-[72.1875rem] bg-linear-to-tr bg-primary h-[100%] opacity-30"
                        />
                    </div>
                    <div className="banneranimation1"></div>
                    <div className="banneranimation2"></div>
                </div>

                <div className="mx-auto max-w-7xl px-0 lg:px-8">
                    <div className="flex flex-wrap">
                        <div className="w-full px-4 lg:w-1/2 pt-5 lg:pt-0">
                            <div className="px-4 lg:px-0 pt-10 lg:py-16 text-black">
                                <h1 className="mb-5 text-4xl font-bold !leading-[1.208] text-dark sm:text-[42px] lg:text-[40px] xl:text-5xl">
                                List of Industries and Sectors
                                </h1>
                                <p className="mb-8 text-lg text-gray-700">
                                Detailed overview of various industries and sectors to help individuals understand different educational and career paths. It categorizes fields such as arts, science, engineering, medical, and vocational studies etc. To offer insights for informed decision-making about education and career opportunities. .
                                </p>
                            </div>
                        </div>
                        <div className="w-full lg:w-[calc(50%-100px)] pt-5 pb-20 lg:pt-10 lg:pb-20 lg:ml-[100px] lg:px-0 flex items-center bg-primary rounded-[0px_0px_150px_150px]">
                            <div className="w-full">
                                <div className="block relative">
                                    <div className="px-10 lg:px-16">
                                        <div className="grid grid-cols-1 gap-5">
                                            {/* Course Level Dropdown with Search */}
                                            <div className="relative course-level-dropdown">
                                                <label className="block text-xl font-medium text-white mb-2">
                                                Select Industry Level:
                                                </label>
                                                <div className="relative">
                                                    <div className="block w-full relative bg-white rounded-full z-[1]">
                                                        <span className="absolute top-2 bottom-2 left-4 flex items-center text-primary z-[-1]">
                                                            <svg className="size-5" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M219.3 .5c3.1-.6 6.3-.6 9.4 0l200 40C439.9 42.7 448 52.6 448 64s-8.1 21.3-19.3 23.5L352 102.9l0 57.1c0 70.7-57.3 128-128 128s-128-57.3-128-128l0-57.1L48 93.3l0 65.1 15.7 78.4c.9 4.7-.3 9.6-3.3 13.3s-7.6 5.9-12.4 5.9l-32 0c-4.8 0-9.3-2.1-12.4-5.9s-4.3-8.6-3.3-13.3L16 158.4l0-71.8C6.5 83.3 0 74.3 0 64C0 52.6 8.1 42.7 19.3 40.5l200-40zM111.9 327.7c10.5-3.4 21.8 .4 29.4 8.5l71 75.5c6.3 6.7 17 6.7 23.3 0l71-75.5c7.6-8.1 18.9-11.9 29.4-8.5C401 348.6 448 409.4 448 481.3c0 17-13.8 30.7-30.7 30.7L30.7 512C13.8 512 0 498.2 0 481.3c0-71.9 47-132.7 111.9-153.6z" /></svg>
                                                        </span>
                                                        <input
                                                            type="text"
                                                            placeholder="Select Industry Level:"
                                                            value={courseLevelSearch}
                                                            onChange={(e) => handleCourseLevelSearch(e.target.value)}
                                                            onClick={() => setIsCourseLevelOpen(true)}
                                                            className="w-full text-lg pl-12 pr-10 py-3 border border-primary rounded-full focus:outline-none bg-transparent"
                                                        />
                                                        <span className="absolute top-2 bottom-2 right-3 flex items-center text-primary z-[-1]">
                                                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor"><path d="M201.4 374.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 306.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" /></svg>
                                                        </span>
                                                    </div>
                                                    {isCourseLevelOpen && (
                                                        <ul className="absolute z-10 w-full max-h-60 overflow-y-auto bg-white text-black rounded-lg shadow-lg mt-1">
                                                            {filteredCourseLevels.map((level) => (
                                                                <li
                                                                    key={level.id}
                                                                    onClick={() => {
                                                                        selectCourseLevel(level);
                                                                        setCourseLevelSearch(""); // Reset search input
                                                                        setFilteredCourseLevels(courseLevels); // Reset to full list
                                                                    }}
                                                                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                                                >
                                                                    {level.name}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                    {selectedCourseLevel && (
                                                        <div className="inline-flex items-center text-sm mt-1 py-2 px-3 bg-gray-200 rounded-full">
                                                            Selected: {courseLevels.find((l) => l.id === selectedCourseLevel)?.name}
                                                            <span
                                                                className="size-5 text-gray-400 ml-2 cursor-pointer"
                                                                onClick={() => {
                                                                    setSelectedCourseLevel(null);
                                                                    setCourseLevelSearch(""); // Reset search input
                                                                    setFilteredCourseLevels(courseLevels); // Reset to full list
                                                                }}
                                                            >
                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                                                                    <path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z" />
                                                                </svg>
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Category Dropdown with Search */}
                                            <div className="relative category-dropdown">
                                                <label className="block text-xl font-medium text-white mb-2">
                                                Select Course Level
                                                </label>
                                                <div className="relative">
                                                    <div className="block w-full relative bg-white rounded-full z-[1]">
                                                        <span className="absolute top-2 bottom-2 left-4 flex items-center text-primary z-[-1]">
                                                            <svg className="size-5" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M3.9 54.9C10.5 40.9 24.5 32 40 32l432 0c15.5 0 29.5 8.9 36.1 22.9s4.6 30.5-5.2 42.5L320 320.9 320 448c0 12.1-6.8 23.2-17.7 28.6s-23.8 4.3-33.5-3l-64-48c-8.1-6-12.8-15.5-12.8-25.6l0-79.1L9 97.3C-.7 85.4-2.8 68.8 3.9 54.9z" /></svg>
                                                        </span>
                                                        <input
                                                            type="text"
                                                            placeholder="e.g. Engineering, Medical, etc."
                                                            value={categorySearch}
                                                            onChange={(e) => handleCategorySearch(e.target.value)}
                                                            onClick={() => setIsCategoryOpen(true)}
                                                            disabled={!selectedCourseLevel}
                                                            className="w-full bg-transparent text-lg pl-12 pr-10 py-3 border border-primary rounded-full focus:outline-none disabled:opacity-[0.7]"
                                                        />
                                                        <span className="absolute top-2 bottom-2 right-3 flex items-center text-primary z-[-1]">
                                                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor"><path d="M201.4 374.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 306.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" /></svg>
                                                        </span>
                                                    </div>
                                                    {isCategoryOpen && selectedCourseLevel && (
                                                        <ul className="absolute z-10 w-full max-h-60 overflow-y-auto bg-white text-black rounded-lg shadow-lg mt-1">
                                                            {filteredCategories.map((category) => (
                                                                <li
                                                                    key={category.id}
                                                                    onClick={() => {
                                                                        selectCategory(category);
                                                                        setCategorySearch(""); // Reset search input
                                                                        setFilteredCategories(categories); // Reset to full list
                                                                    }}
                                                                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                                                >
                                                                    {category.name}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                    {selectedCategory && (
                                                        <div className="inline-flex items-center text-sm mt-1 py-2 px-3 bg-gray-200 rounded-full">
                                                            Selected: {categories.find((c) => c.id === selectedCategory)?.name}
                                                            <span
                                                                className="size-5 text-gray-400 ml-2 cursor-pointer"
                                                                onClick={() => {
                                                                    setSelectedCategory(null);
                                                                    setCategorySearch(""); // Reset search input
                                                                    setFilteredCategories(categories); // Reset to full list
                                                                }}
                                                            >
                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                                                                    <path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z" />
                                                                </svg>
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Specialization Dropdown with Search */}
                                            <div className="relative specialization-dropdown">
                                                <label className="block text-xl font-medium text-white mb-2">
                                                    Select Specialization
                                                </label>
                                                <div className="relative">
                                                    <div className="block w-full relative bg-white rounded-full z-[1]">
                                                        <span className="absolute top-2 bottom-2 left-4 flex items-center text-primary z-[-1]">
                                                            <svg className="size-5" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M3.9 54.9C10.5 40.9 24.5 32 40 32l432 0c15.5 0 29.5 8.9 36.1 22.9s4.6 30.5-5.2 42.5L320 320.9 320 448c0 12.1-6.8 23.2-17.7 28.6s-23.8 4.3-33.5-3l-64-48c-8.1-6-12.8-15.5-12.8-25.6l0-79.1L9 97.3C-.7 85.4-2.8 68.8 3.9 54.9z" /></svg>
                                                        </span>
                                                        <input
                                                            type="text"
                                                            placeholder="e.g. Computer Science, Civil Engineering, etc."
                                                            value={specializationSearch}
                                                            onChange={(e) => handleSpecializationSearch(e.target.value)}
                                                            onClick={() => setIsSpecializationOpen(true)}
                                                            disabled={!selectedCategory}
                                                            className="w-full bg-transparent text-lg pl-12 pr-10 py-3 border border-primary rounded-full focus:outline-none disabled:opacity-[0.7]"
                                                        />
                                                        <span className="absolute top-2 bottom-2 right-3 flex items-center text-primary z-[-1]">
                                                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor"><path d="M201.4 374.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 306.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" /></svg>
                                                        </span>
                                                    </div>
                                                    {isSpecializationOpen && selectedCategory && (
                                                        <ul className="absolute z-10 w-full max-h-60 overflow-y-auto bg-white text-black rounded-lg shadow-lg mt-1">
                                                            {filteredSpecializations.map((specialization) => (
                                                                <li
                                                                    key={specialization.id}
                                                                    onClick={() => {
                                                                        selectSpecialization(specialization);
                                                                        setSpecializationSearch(""); // Reset search input
                                                                        setFilteredSpecializations(specializations); // Reset to full list
                                                                    }}
                                                                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                                                >
                                                                    {specialization.name}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                    {selectedSpecialization && (
                                                        <div className="inline-flex items-center text-sm mt-1 py-2 px-3 bg-gray-200 rounded-full">
                                                            Selected: {specializations.find((s) => s.id === selectedSpecialization)?.name}
                                                            <span
                                                                className="size-5 text-gray-400 ml-2 cursor-pointer"
                                                                onClick={() => {
                                                                    setSelectedSpecialization(null);
                                                                    setSpecializationSearch(""); // Reset search input
                                                                    setFilteredSpecializations(specializations); // Reset to full list
                                                                }}
                                                            >
                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
                                                                    <path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z" />
                                                                </svg>
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Specialization Details Section */}
            {specializationDetails && (
                <div className="w-full block py-16 border-b border-gray-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="block">
                            <h3 className="text-2xl font-semibold mb-5 pb-2 border-b border-gray-200">Information</h3>
                            {/* {specializationDetails.data.map((descdata, index) => ( */}
                                <div >
                                    <p className="text-gray-700 mb-4 text-lg"><strong className="font-bold">Name :</strong> {specializationDetails.name}</p>
                                    <p className="text-gray-700 mb-4 text-lg"><strong className="font-bold">Description:</strong> {specializationDetails.description}</p>
                                </div>
                            {/* ))} */}
                            {/* <p className="mb-5 text-gray-700 text-lg"><strong className="font-bold">Industry Type:</strong> Choose your preferred industry type to start your career journey.</p> */}
                            {/* <div>
                                <h4 className="font-bold mb-2 text-lg">Related Industries:</h4>
                                <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-gray-700 text-lg">
                                    {JSON.parse(specializationDetails.data[0].industries).map((industryObj) => (
                                        <li key={industryObj.id}>
                                            <span className="flex items-center gap-3 px-6 py-3 font-semibold rounded-lg border border-gray-200 bg-[linear-gradient(30deg,#ffffff_0%,#e3e3e3_100%)]">
                                                <span className='size-5 text-primary'>
                                                    <svg xmlns="http://www.w3.org/2000/svg" fill='currentColor' viewBox="0 0 512 512"><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-111 111-47-47c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l64 64c9.4 9.4 24.6 9.4 33.9 0L369 209z" /></svg>
                                                </span>
                                                {industryObj.industry_name}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div> */}
                        </div>
                    </div>
                    
                </div>
            )}
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
  <div className="row">
    <div className="col-12 col-lg-12 text-center">
      <br />
      <p className="text-base sm:text-lg md:text-xl">
        Seeking a career in the information technology sector? Start your journey and engage with top industry positions today. To boost your professional path.
      </p>
    </div>

    <div className="col-12 d-flex justify-content-center mt-4 mb-4">
      <a
        href="https://lywo.cloudxperte.com/#/login"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white bg-primary border-0 py-2 px-6 focus:outline-none hover:bg-orange-600 rounded-full text-lg"
      >
        Apply now
      </a>
    </div>
  </div>
</div>

            {/* CTA Section */}
            <section className="w-full bg-gray-100 py-16 relative isolate overflow-hidden">
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <svg
                        aria-hidden="true"
                        className="absolute top-0 left-[max(50%,25rem)] h-[64rem] w-[128rem] -translate-x-1/2 stroke-gray-200 [mask-image:radial-gradient(64rem_64rem_at_top,white,transparent)]"
                    >
                        <defs>
                            <pattern
                                x="50%"
                                y={-1}
                                id="e813992c-7d03-4cc4-a2bd-151760b470a0"
                                width={200}
                                height={200}
                                patternUnits="userSpaceOnUse"
                            >
                                <path d="M100 200V.5M.5 .5H200" fill="none" />
                            </pattern>
                        </defs>
                        <svg x="50%" y={-1} className="overflow-visible fill-gray-50">
                            <path
                                d="M-100.5 0h201v201h-201Z M699.5 0h201v201h-201Z M499.5 400h201v201h-201Z M-300.5 600h201v201h-201Z"
                                strokeWidth={0}
                            />
                        </svg>
                        <rect fill="url(#e813992c-7d03-4cc4-a2bd-151760b470a0)" width="100%" height="100%" strokeWidth={0} />
                    </svg>
                </div>
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="relative isolate overflow-hidden bg-[linear-gradient(345deg,#ff7401_0%,#0f0f0f_100%)] px-6 pt-16 shadow-2xl sm:rounded-3xl sm:px-16 md:pt-24 lg:flex lg:gap-x-20 lg:px-24 lg:pt-0">
                        <svg
                            viewBox="0 0 1024 1024"
                            aria-hidden="true"
                            className="absolute top-1/2 left-1/2 -z-10 size-[64rem] -translate-y-1/2 [mask-image:radial-gradient(closest-side,white,transparent)] sm:left-full sm:-ml-80 lg:left-1/2 lg:ml-0 lg:-translate-x-1/2 lg:translate-y-0"
                        >
                            <circle r={512} cx={512} cy={512} fill="url(#759c1415-0410-454c-8f7c-9a820de03641)" fillOpacity="0.9" />
                            <defs>
                                <radialGradient id="759c1415-0410-454c-8f7c-9a820de03641">
                                    <stop stopColor="#fff" />
                                    <stop offset={1} stopColor="#000" />
                                </radialGradient>
                            </defs>
                        </svg>
                        <div className="mx-auto max-w-md text-center lg:mx-0 lg:flex-auto lg:py-32 lg:text-left lg:ml-[60%]">
                            <h2 className="text-4xl font-semibold tracking-tight text-balance text-white">
                                Educational institutions pave the way for lifelong learning and knowledge.
                            </h2>
                            <p className="text-white text-lg mt-5">Click here to explore detailed information on various colleges in India.</p>
                            <a href="https://www.edsys.in/colleges-in-india/" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-lg font-medium text-white hover:bg-orange-600 lg:px-7 mt-5" target='_blank' >Know more</a>
                        </div>
                        <div className="flex items-center justify-center lg:absolute top-0 left-0 bottom-0 lg:w-[50%] lg:h-full bg-[url('/images/app-feature-img3.webp')] bg-cover mt-10 lg:rounded-r-3xl lg:mt-0">
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}