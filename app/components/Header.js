'use client';
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {

    // mobile menu open/close
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    // submenu open/close
    const [submenuStates, setSubmenuStates] = useState({});
    const toggleSubmenu = (index) => {
        setSubmenuStates((prevStates) => ({
            ...prevStates,
            [index]: !prevStates[index],
        }));
    };

    // Menu items
    const menuItems = [
        // { label: "Home", href: "/" },
        { label: "About Us", href: "/about-us" },
        {
            label: "Services", href: "/", submenu: [
                { label: "Educational App Development", href: "/" },
            ]
        },
        {
            label: "Our Apps", href: "/our-apps", submenu: [
                { label: "Parents App", href: "/parents-app" },
                { label: "Teachers App", href: "/app-for-teachers" },
                { label: "Student App", href: "/student-app" },
            ]
        },
        {
            label: "Directories", href: "/", submenu: [
                { label: "Educational Apps", href: "https://educationalmobileapps.com/educational-app/?utm_source=edsys_home_pg&utm_medium=menu_drop_dir_btn&utm_campaign=lead-gen" },
                { label: "EdTech Apps", href: "https://educationalmobileapps.com/edtech-apps/?utm_source=edsys_home_pg&utm_medium=menu_drop_dir_btn&utm_campaign=lead-gen" },
                { label: "World Educational List", href: "/world-educational-list" },
                { label: "Industry List", href: "/list-of-industries-and-sectors" },
            ]
        },
        {
            label: "Resources", href: "/blog", submenu: [
                { label: "Educational Content", href: "/blog" },
                { label: "Insights", href: "/" },
                { label: "Editor's Pick", href: "/" },
                { label: "Infographics", href: "/" },
            ]
        },
        { label: "Pricing", href: "/pricing" },
        { label: "Contact Us", href: "/contact-us" },
    ];

    // For fixed scroll header
    const [isScrolled, setIsScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
            <header className={`flex flex-col justify-between items-center w-full shadow-[0_4px_50px_rgba(0,0,0,0.1)] fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'pb-1 bg-[rgba(255,255,255,0.7)] backdrop-blur' : 'pb-4 bg-white'
                }`}>
                <div className={`hidden w-full bg-gray-100 py-2 ${isScrolled ? 'hidden ' : 'lg:flex'}`}>
                    <div className="w-full mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="flex justify-between w-full">
                            <a href="tel:+91 811 386 7000" className="inline-flex items-center text-sm gap-2 text-gray-500 hover:text-black"><img src="/images/flg_ind.png" alt="YellowCalf" className="size-4" /> +91 811 386 7000</a>
                            <ul className="flex items-center gap-8">
                                <li>
                                    <a href="https://educationalmobileapps.com/educational-app/?utm_source=yc_home_pg&utm_medium=top_edu_app_dir_btn&utm_campaign=lead-gen" target="_blank" className="text-gray-500 py-4 text-sm font-normal hover:text-black">Educational App Directory</a>
                                </li>
                                <li>
                                    <a href="https://www.edsys.in/schools-in-india/?utm_source=yc_home_pg&utm_medium=top_school_dir_btn&utm_campaign=lead-gen" target="_blank" className="text-gray-500 py-4 text-sm font-normal hover:text-black">Schools Directory</a>
                                </li>
                                <li>
                                    <a href="https://app.edsys.in/register/school/?utm_source=yc_home_pg&utm_medium=top_register_btn&utm_campaign=lead-gen" target="_blank" className="text-gray-500 py-4 text-sm font-normal hover:text-black">
                                        <span className="inline-flex size-[15px] relative top-[2px] mr-2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M352 96l64 0c17.7 0 32 14.3 32 32l0 256c0 17.7-14.3 32-32 32l-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c53 0 96-43 96-96l0-256c0-53-43-96-96-96l-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32zm-9.4 182.6c12.5-12.5 12.5-32.8 0-45.3l-128-128c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L242.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l210.7 0-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l128-128z" fill="#9ca3af" /></svg></span>
                                        Register As School
                                    </a>
                                </li>
                                <li>
                                    <a href="https://app.edsys.in/login/?utm_source=yc_home_pg&utm_medium=top_login_btn&utm_campaign=lead-gen" target="_blank" className="text-gray-500 py-4 text-sm font-normal hover:text-black">
                                        <span className="inline-flex size-[14px] relative top-[2px] mr-2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M144 144l0 48 160 0 0-48c0-44.2-35.8-80-80-80s-80 35.8-80 80zM80 192l0-48C80 64.5 144.5 0 224 0s144 64.5 144 144l0 48 16 0c35.3 0 64 28.7 64 64l0 192c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 256c0-35.3 28.7-64 64-64l16 0z" fill="#9ca3af" /></svg></span>
                                        Login
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <nav className={`w-full mx-auto max-w-7xl px-6 lg:px-8 ${isScrolled ? 'pt-1' : 'pt-4'}`}>
                    <div className="flex justify-between w-full">
                        <Link href="/" className="inline-flex items-center">
                            <img src="/images/logo.svg" alt="YellowCalf" className="w-auto h-12" />
                        </Link>
                        <ul className="hidden lg:flex items-center">

                            {/* Software mega menu */}
                            <li className="group mr-6 last:mr-0 py-4 relative text-gray-600">
                                <Link href='/' className="text-gray-600 py-4 text-base font-semibold group-hover:text-black">
                                    Our Software
                                    <span className="inline-block ml-2">
                                        <svg width="21" height="13" viewBox="0 0 21 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-2">
                                            <path d="M1 1.5L10.5 11L20 1.5" stroke="black" strokeWidth="2" strokeLinecap="round" className="stroke-gray-500 group-hover:stroke-black" />
                                        </svg>
                                    </span>
                                </Link>
                                <ul className="absolute top-full left-0 bg-white shadow-lg w-[35vw] border border-gray-100 rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible flex flex-wrap py-4 px-4">
                                    <li className="flex flex-wrap flex-col w-1/2">
                                        <h3 className="font-semibold text-black pb-2 mb-3 border-b border-gray-200">Features</h3>
                                        <div className="flex flex-col gap-3">
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Features</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Hierarchy Of Management</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">SchoolTV</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Online Student Attendance</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Timetable Management</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Video Conferencing</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Command Center</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Parent Portal</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">EYFS</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">S-Info Screen Sharing</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Library</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">School Bus Attendance</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Work Force Management</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Product Security</a>
                                        </div>
                                    </li>
                                    <li className="flex flex-wrap flex-col w-1/2">
                                        <h3 className="font-semibold text-black pb-2 mb-3 border-b border-gray-200">Solutions</h3>
                                        <div className="flex flex-col gap-3">
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="https://www.trackschoolbus.com/" target="_blank" rel="noreferrer">Track School Bus</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="https://www.kids.express/" target="_blank" rel="noreferrer">Student Transportation</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">School Management Software</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Education ERP</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Smart Card Solutions</a>
                                            <a className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">E-Learning</a>
                                        </div>
                                    </li>
                                </ul>
                            </li>

                            {/* Other menus */}
                            {menuItems.map((item, index) => (
                                <li key={index} className="group mr-6 last:mr-0 py-4 relative text-gray-600">
                                    <Link href={item.href} className="text-gray-600 py-4 text-base font-semibold group-hover:text-black">
                                        {item.label} {item.submenu &&
                                            <span className="inline-block ml-1">
                                                <svg width="21" height="13" viewBox="0 0 21 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-2">
                                                    <path d="M1 1.5L10.5 11L20 1.5" stroke="black" strokeWidth="2" strokeLinecap="round" className="stroke-gray-500 group-hover:stroke-black" />
                                                </svg>
                                            </span>}
                                    </Link>
                                    {item.submenu && (
                                        <ul className="absolute top-full left-0 bg-white shadow-lg w-60 border border-gray-100 rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible py-2">
                                            {item.submenu.map((submenuItem, submenuIndex) => (
                                                <li key={submenuIndex} className="flex w-full">
                                                    <Link href={submenuItem.href} className="flex w-full py-2 px-4 text-gray-600 text-sm font-semibold hover:text-black hover:bg-gray-50">
                                                        {submenuItem.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                        {/* <div className="hidden lg:inline-flex items-center">
                            <Link href="/contact-us" className="px-4 py-2 bg-primary text-white text-base font-semibold rounded-full hover:bg-orange-600">Get started</Link>
                        </div> */}

                        {/* Mobile Menu */}
                        <div className="lg:hidden flex items-center">
                            <button className="text-gray-600 hover:text-gray-800 outline-none" onClick={toggleMobileMenu} style={{ display: mobileMenuOpen ? "none" : "block" }}>
                                <svg width="19" height="14" viewBox="0 0 19 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                                    <path d="M1 1H18" stroke="black" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M7 7H18" stroke="black" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M1 13H18" stroke="black" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </nav>
            </header>

            <div className="md:hidden w-full h-full fixed top-0 left-0 bottom-0 z-50" style={{ display: mobileMenuOpen ? "block" : "none" }}>
                {/* Menu overlay */}
                <div className="flex items-start justify-end absolute top-0 left-0 right-0 bottom-0 z-0 bg-[rgba(0,0,0,0.5)]" onClick={toggleMobileMenu}>
                    <button className="relative py-7 px-5">
                        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                            <path d="M1 1L16 16" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <path d="M16 1L0.999999 16" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu Items */}
                <div className="flex flex-col w-10/12 h-full shadow-2xl bg-white relative z-10 overflow-auto">
                    <div className="block w-full p-5">
                        <ul className="flex flex-col">
                            <li className="flex flex-col items-center w-full group py-3 relative text-gray-600">
                                <span className="flex w-full items-center justify-between text-gray-600 p3-4 text-base font-semibold group-hover:text-black">
                                    Our Software
                                    <span className="inline-flex w-10 justify-end absolute top-4 right-0 cursor-pointer" onClick={() => toggleSubmenu(0)}>
                                        <svg width="21" height="13" viewBox="0 0 21 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3">
                                            <path d="M1 1.5L10.5 11L20 1.5" stroke="black" strokeWidth="2" strokeLinecap="round" className="stroke-gray-500 group-hover:stroke-black" />
                                        </svg>
                                    </span>
                                </span>
                                <ul className={`relative shadow-lg w-full border border-gray-100 rounded-md mt-2 ${submenuStates[0] ? 'block' : 'hidden'
                                    }`}>
                                    <li className="flex flex-wrap flex-col w-full p-4">
                                        <h3 className="font-semibold text-black pb-2 mb-3 border-b border-gray-200">Features</h3>
                                        <div className="flex flex-col gap-3">
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Features</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Hierarchy Of Management</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">SchoolTV</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Online Student Attendance</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Timetable Management</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Video Conferencing</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Command Center</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Parent Portal</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">EYFS</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">S-Info Screen Sharing</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Library</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">School Bus Attendance</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Work Force Management</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Product Security</a>
                                        </div>
                                    </li>
                                    <li className="flex flex-wrap flex-col w-full p-4">
                                        <h3 className="font-semibold text-black pb-2 mb-3 border-b border-gray-200">Solutions</h3>
                                        <div className="flex flex-col gap-3">
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">School Management Software</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Education ERP</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">Smart Card Solutions</a>
                                            <a onClick={toggleMobileMenu} className="inline-flex text-gray-600 text-sm font-semibold hover:text-black" href="#">E-Learning</a>
                                        </div>
                                    </li>
                                </ul>
                            </li>

                            {menuItems.map((item, index) => (
                                <li key={index} className="flex flex-col items-center w-full group py-3 relative text-gray-600">
                                    <Link onClick={toggleMobileMenu} href={item.href} className="flex w-full items-center justify-between text-gray-600 p3-4 text-base font-semibold group-hover:text-black">
                                        {item.label}
                                    </Link>
                                    {item.submenu &&
                                        <span className="inline-flex w-10 justify-end absolute top-4 right-0 cursor-pointer" onClick={() => toggleSubmenu(index)}>
                                            <svg width="21" height="13" viewBox="0 0 21 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3">
                                                <path d="M1 1.5L10.5 11L20 1.5" stroke="black" strokeWidth="2" strokeLinecap="round" className="stroke-gray-500 group-hover:stroke-black" />
                                            </svg>
                                        </span>}
                                    {item.submenu && (
                                        <ul className={`relative shadow-lg w-full border border-gray-100 rounded-md mt-2 ${submenuStates[index] ? 'block' : 'hidden'
                                            }`}>
                                            {item.submenu.map((submenuItem, submenuIndex) => (
                                                <li key={submenuIndex} className="flex w-full">
                                                    <Link onClick={toggleMobileMenu} href={submenuItem.href} className="flex w-full py-2 px-4 text-gray-600 text-base font-semibold hover:text-black hover:bg-gray-50">
                                                        {submenuItem.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                        <div className="py-5 mt-5 border-t border-gray-100">
                            <Link onClick={toggleMobileMenu} href="/contact-us" className="px-4 py-2 bg-orange-500 text-white text-base font-semibold rounded-md hover:bg-orange-600">Get started</Link>
                        </div>
                        <ul className="py-5 mt-5 border-t border-gray-100 flex flex-col gap-3">
                            <li>
                                <a href="tel:+91 811 386 7000" className="inline-flex items-center gap-2 text-gray-600"><img src="/images/flg_ind.png" alt="YellowCalf" className="size-4" /> +91 811 386 7000</a>
                            </li>
                            <li>
                                <a href="https://educationalmobileapps.com/educational-app/?utm_source=yc_home_pg&utm_medium=top_edu_app_dir_btn&utm_campaign=lead-gen" target="_blank" className="text-gray-600 py-4 text-base font-normal hover:text-black">Educational App Directory</a>
                            </li>
                            <li>
                                <a href="https://www.edsys.in/schools-in-india/?utm_source=yc_home_pg&utm_medium=top_school_dir_btn&utm_campaign=lead-gen" target="_blank" className="text-gray-600 py-4 text-base font-normal hover:text-black">Schools Directory</a>
                            </li>
                            <li>
                                <a href="https://app.edsys.in/register/school/?utm_source=yc_home_pg&utm_medium=top_register_btn&utm_campaign=lead-gen" target="_blank" className="text-gray-600 py-4 text-base font-normal hover:text-black">
                                    <span className="inline-flex size-4 relative top-[2px] mr-2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M352 96l64 0c17.7 0 32 14.3 32 32l0 256c0 17.7-14.3 32-32 32l-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c53 0 96-43 96-96l0-256c0-53-43-96-96-96l-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32zm-9.4 182.6c12.5-12.5 12.5-32.8 0-45.3l-128-128c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L242.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l210.7 0-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l128-128z" fill="#4b5563" /></svg></span>
                                    Register As School
                                </a>
                            </li>
                            <li>
                                <a href="https://app.edsys.in/login/?utm_source=yc_home_pg&utm_medium=top_login_btn&utm_campaign=lead-gen" target="_blank" className="text-gray-600 py-4 text-base font-normal hover:text-black">
                                    <span className="inline-flex size-4 relative top-[2px] mr-2"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M144 144l0 48 160 0 0-48c0-44.2-35.8-80-80-80s-80 35.8-80 80zM80 192l0-48C80 64.5 144.5 0 224 0s144 64.5 144 144l0 48 16 0c35.3 0 64 28.7 64 64l0 192c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 256c0-35.3 28.7-64 64-64l16 0z" fill="#4b5563" /></svg></span>
                                    Login
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}