'use client';
import Link from "next/link";
import React, { useState, useEffect } from "react";
// import ContactForm from "./ContactForm";
import ContactFormV2 from "./ContactFormV2";

export default function FooterSection() {

    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about-us" },
        { label: "Our Apps", href: "/our-apps" },
        { label: "Pricing", href: "/pricing" },
        { label: "Blog", href: "/blog" },
        { label: "Contact Us", href: "/contact-us" },
    ];

    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleChatBox = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            <section className="text-gray-600 body-font relative">
                <div className="w-full mx-auto max-w-7xl px-6 lg:px-8 py-24 flex sm:flex-nowrap flex-wrap">
                    <div className="lg:w-2/3 md:w-1/2 bg-gray-300 rounded-lg overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d468.98530241286926!2d75.36858311295519!3d19.887186257896104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdba2c1b880aa3f%3A0x4dc783596ed56f11!2sSoftware%20Technology%20Parks%20of%20India!5e0!3m2!1sen!2sin!4v1742307444377!5m2!1sen!2sin" width="100%" height="100%" className="absolute inset-0" frameBorder="0" title="map" marginHeight="0" marginWidth="0" scrolling="no" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                        <div className="bg-white relative flex flex-wrap py-6 rounded shadow-md">
                            <div className="lg:w-1/2 px-6">
                                <h2 className="title-font font-semibold text-gray-900 tracking-widest text-xs">ADDRESS</h2>
                                <p className="mt-1">15, Software Technology Park of India, Chikalthana MIDC Area, Aurangabad, Maharashtra 431210</p>
                            </div>
                            <div className="lg:w-1/2 px-6 mt-4 lg:mt-0">
                                <h2 className="title-font font-semibold text-gray-900 tracking-widest text-xs">EMAIL</h2>
                                <a href="mailto:info@yellowcalf.com" className="text-gray-900 leading-relaxed">info@yellowcalf.com</a>
                                <h2 className="title-font font-semibold text-gray-900 tracking-widest text-xs mt-4">PHONE</h2>
                                <p className="leading-relaxed">+91 811 386 7000</p>
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-1/3 md:w-1/2 bg-white flex flex-col md:ml-auto w-full md:py-8 mt-8 md:mt-0">
                        <ContactFormV2 />
                    </div>
                </div>
            </section>
            <footer className="py-8 bg-white sm:p-10 dark:bg-gray-800">
                <div className="w-full mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="md:flex md:justify-between">
                        <div className="grid grid-cols-1 gap-8 sm:gap-6 sm:grid-cols-2">
                            <div className="mb-6">
                                <Link href="/" className="flex items-center">
                                    <img src="/images/logo-light.svg" className="mr-3" alt="YellowCalf" />
                                </Link>
                            </div>
                            <div className="w-full grid grid-cols-1 gap-8 sm:gap-6 sm:grid-cols-2">
                                <div>
                                    <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Address</h2>
                                    <ul className="text-gray-600 dark:text-gray-400">
                                        <li className="mb-4">
                                            <span>Edsys Tower, Kamaleswaram, Trivandrum-695009, India.</span>
                                        </li>
                                        <li className="mb-4">
                                            <span>Call: +91 811 386 7000</span>
                                        </li>
                                        <li className="mb-4">
                                            <span>Email: </span><a href="mailto:info@yellowcalf.com">info@yellowcalf.com</a>
                                        </li>
                                    </ul>
                                </div>
                                <div>
                                    <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Quick Links</h2>
                                    <ul className="text-gray-600 dark:text-gray-400">
                                        {menuItems.map((item, index) => (
                                            <li key={index} className="mb-4">
                                                <Link href={item.href} className="hover:underline">
                                                    {item.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
                    <div className="sm:flex sm:items-center sm:justify-between">
                        <div className="flex gap-2 sm:gap-5 sm:items-center flex-col sm:flex-row mb-10 sm:mb-0">
                            <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">© 2025 <Link href="/" className="hover:underline">YellowCalf</Link>. All Rights Reserved.
                            </span>
                            <ul className="list-disc ml-5 sm:flex sm:gap-10">
                                <li className="text-white">
                                    <Link href="/privacy-policy" className="text-sm text-gray-500 dark:text-gray-400 hover:underline">Privacy Policy</Link>
                                </li>
                                <li className="text-white">
                                    <Link href="/terms-conditions" className="text-sm text-gray-500 dark:text-gray-400 hover:underline">Terms & Conditions</Link>
                                </li>
                            </ul>
                        </div>
                        <div className="flex mt-4 space-x-6 sm:justify-center sm:mt-0">
                            <a href="#" className="text-gray-500 hover:text-gray-900 dark:hover:text-white">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                            </a>
                            <a href="#" className="text-gray-500 hover:text-gray-900 dark:hover:text-white">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                            </a>
                            <a href="#" className="text-gray-500 hover:text-gray-900 dark:hover:text-white">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                            </a>
                            <a href="#" className="text-gray-500 hover:text-gray-900 dark:hover:text-white">
                                <svg className="w-5 h-5" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path d="M496 256c0 137-111 248-248 248-25.6 0-50.2-3.9-73.4-11.1 10.1-16.5 25.2-43.5 30.8-65 3-11.6 15.4-59 15.4-59 8.1 15.4 31.7 28.5 56.8 28.5 74.8 0 128.7-68.8 128.7-154.3 0-81.9-66.9-143.2-152.9-143.2-107 0-163.9 71.8-163.9 150.1 0 36.4 19.4 81.7 50.3 96.1 4.7 2.2 7.2 1.2 8.3-3.3 .8-3.4 5-20.3 6.9-28.1 .6-2.5 .3-4.7-1.7-7.1-10.1-12.5-18.3-35.3-18.3-56.6 0-54.7 41.4-107.6 112-107.6 60.9 0 103.6 41.5 103.6 100.9 0 67.1-33.9 113.6-78 113.6-24.3 0-42.6-20.1-36.7-44.8 7-29.5 20.5-61.3 20.5-82.6 0-19-10.2-34.9-31.4-34.9-24.9 0-44.9 25.7-44.9 60.2 0 22 7.4 36.8 7.4 36.8s-24.5 103.8-29 123.2c-5 21.4-3 51.6-.9 71.2C65.4 450.9 0 361.1 0 256 0 119 111 8 248 8s248 111 248 248z" /></svg>
                            </a>
                            <a href="#" className="text-gray-500 hover:text-gray-900 dark:hover:text-white">
                                <svg className="w-5 h-5" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" /></svg>
                            </a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Scroll to top button */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`fixed bottom-8 right-8 w-[40px] h-[40px] rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-all z-20 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                aria-label="Scroll to top"
            > <span className="flex items-center justify-center size-5">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 10l7-7m0 0l7 7m-7-7v18"
                        />
                    </svg>
                </span>
            </button>

            {/* WhatsApp button */}
            {/* <a href="https://wa.me/+918113867000" className="fixed bottom-20 right-7 w-[50px] h-[50px] rounded-full bg-green-500 flex items-center justify-center text-white hover:bg-green-600 transition-all z-20 lg:hidden" aria-label="Whatsapp">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="#fff" className="size-[36px]"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" /></svg>
            </a> */}

            <style jsx>{`
                #whatsapp-chat-widget {
                    display: none
                }
                .wa-messenger-svg-whatsapp {
                    pointer-events: none;
                    font-size: 35px;
                    color: #fff;
                    align-items: center
                }
                .wa-chat-box {
                    background-color: #fff;
                    z-index: 999;
                    margin-bottom: 150px;
                    width: 360px;
                    position: fixed;
                    bottom: 0;
                    right: 30px;
                    border-radius: 10px;
                    box-shadow: 2px 2px 6px rgba(0,0,0,.4);
                    font: 400 normal 15px/1.3 -apple-system,BlinkMacSystemFont,Roboto,Open Sans,Helvetica Neue,sans-serif
                }
                .wa-chat-box-header {
                    height: 100px;
                    max-height: 100px;
                    min-height: 100px;
                    background-color: #075e54;
                    color: #fff;
                    border-radius: 10px 10px 0 0;
                    display: flex;
                    align-items: center
                }
                .wa-chat-box-brand {
                    margin-left: 20px;
                    width: 50px;
                    height: 50px;
                    border-radius: 25px;
                    box-shadow: 2px 2px 6px rgba(0,0,0,.4);
                    vertical-align: middle;
                    border-style: none
                }
                .wa-chat-box-brand-text {
                    margin-left: 20px
                }
                .wa-chat-box-brand-name {
                    font-size: 16px;
                    font-weight: 700;
                    line-height: 20px
                }
                .wa-chat-box-brand-subtitle {
                    font-size: 13px;
                    line-height: 18px;
                    margin-top: 4px
                }
                .wa-chat-bubble-close-btn {
                    cursor: pointer;
                    position: absolute;
                    right: 20px;
                    top: 20px;
                    font-size: 16px;
                    font-weight: 300
                }
                .wa-chat-box-content {
                    background-image: url(/images/whatsappbg.webp);
                    background-size: cover;
                    background-repeat: no-repeat
                }
                .wa-chat-box-content-chat {
                    background-color: #fff;
                    display: inline-block;
                    margin: 20px;
                    padding: 10px;
                    border-radius: 10px
                }
                .wa-chat-box-content-chat-brand {
                    font-size: 13px;
                    font-weight: 700;
                    line-height: 18px;
                    color: rgba(0,0,0,.4)
                }
                .wa-chat-box-content-chat-welcome {
                    font-size: 14px;
                    line-height: 19px;
                    margin-top: 4px;
                    color: #111
                }
                .wa-chat-box-send {
                    background-color: #fff
                }
                .wa-chat-box-content-send-btn {
                    text-decoration: none;
                    color: #fff!important;
                    font-size: 15px;
                    font-weight: 700;
                    line-height: 20px;
                    cursor: pointer;
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    -webkit-appearance: none;
                    padding: 8px 12px;
                    border-radius: 25px;
                    border: initial none;
                    border-color: initial;
                    border-image: initial;
                    background-color: #25d366!important;
                    margin: 20px;
                    overflow: hidden
                }
                .wa-chat-box-content-send-btn-icon {
                    z-index: 1;
                    font-size: 20px;
                    margin-right: 5px
                }
                #wa-widget-send-button {
                    margin: 0 0 80px 0!important;
                    padding-left: 0;
                    padding-right: 0;
                    position: fixed!important;
                    z-index: 16000160!important;
                    bottom: 0!important;
                    text-align: center!important;
                    height: 50px;
                    min-width: 50px;
                    border-radius: 25px;
                    visibility: visible;
                    transition: none!important;
                    background-color: #25d366;
                    box-shadow: 2px 2px 6px rgba(0,0,0,.4);
                    right: 28px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center
                }
                @media (max-width: 768px) {
                    #whatsapp-chat-widget {
                        display:flex
                    }
                }
                @media (max-width: 540px) {
                    .wa-chat-box {
                        width:90%
                    }
                }
            }
            `}</style>

            <div id="whatsapp-chat-widget" className="whatsapp-chat-widget size-48">
                <div id="wa-widget-send-button" className="size-10" onClick={toggleChatBox}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="#fff" className="size-[36px]"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" /></svg>
                </div>
                {isOpen && (
                    <div id="wa-chat-box" className="wa-chat-box show">
                        <div className="wa-chat-box-header">
                            <img
                                className="wa-chat-box-brand bg-light"
                                src="/images/favicon.png"
                            />
                            <div className="wa-chat-box-brand-text">
                                <div className="wa-chat-box-brand-name">Yellow Calf</div>

                            </div>
                            <div className="wa-chat-bubble-close-btn" onClick={toggleChatBox}>
                                {/* <i
                                    className="fas fa-times closeicon"
                                    style={{ display: "table-row", cursor: "pointer" }}
                                ></i> */}
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" className="size-7" fill="#fff"><path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/></svg>
                            </div>
                        </div>

                        <div className="wa-chat-box-content">
                            <div className="wa-chat-box-content-chat">
                                <div className="wa-chat-box-content-chat-brand">Yellow Calf</div>
                                <div className="wa-chat-box-content-chat-welcome">
                                    Hi there!
                                    <br />
                                    How can I help you today?
                                </div>
                            </div>
                        </div>

                        <div className="wa-chat-box-send">
                            <a
                                role="button"
                                target="_blank"
                                href="https://api.whatsapp.com/send?phone=918113867000&amp;text=Hi YellowCalf Team"
                                title="WhatsApp"
                                className="wa-chat-box-content-send-btn"
                            >
                                <i className="fab fa-whatsapp wa-chat-box-content-send-btn-icon"></i>
                                <span className="wa-chat-box-content-send-btn-text">
                                    Start Chat
                                </span>
                            </a>
                        </div>
                    </div>
                )}
            </div>

        </>
    )
}
