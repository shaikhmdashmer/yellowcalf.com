'use client';
import Link from "next/link";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

const parentAppFeatures = [
    { id: 1, feature: "Dashboard" },
    { id: 2, feature: "Attendance Details" },
    { id: 3, feature: "Leave" },
    { id: 4, feature: "Academic calender" },
    { id: 5, feature: "Attendance Notifications" },
    { id: 6, feature: "Academic" },
    { id: 7, feature: "Curriculum" },
    { id: 8, feature: "Assignment" },
    { id: 9, feature: "Assessment" },
    { id: 10, feature: "E-Learning" },
    { id: 11, feature: "Academic Notification" },
    { id: 12, feature: "Offline Assessment Exam" },
    { id: 13, feature: "Administration" },
    { id: 14, feature: "Fees" },
    { id: 15, feature: "Notification" },
    { id: 16, feature: "Bus Tracking" },
    { id: 17, feature: "Bus Route" },
    { id: 18, feature: "Bus Authorised Person" },
    { id: 19, feature: "Bus Notifications" },
    { id: 20, feature: "Cashless Wallet" },
    { id: 21, feature: "Communication" },
    { id: 22, feature: "Chat" },
    { id: 23, feature: "Notice board" },
    { id: 24, feature: "Feeds" },
    { id: 25, feature: "Communication Notification" },
    { id: 26, feature: "Diary" },
    { id: 27, feature: "My Diary" },
    { id: 28, feature: "Diary Notification" },
    { id: 29, feature: "Setting" },
    { id: 30, feature: "LogOut" }
];

const teachersAppFeatures = [
    { id: 1, feature: "Dashboard" },
    { id: 2, feature: "Academics" },
    { id: 3, feature: "Assessment" },
    { id: 4, feature: "E-Learning" },
    { id: 5, feature: "Notifications" },
    { id: 6, feature: "More" },
    { id: 7, feature: "Syllabus" },
    { id: 8, feature: "Time Table" },
    { id: 9, feature: "Apply Leaves" },
    { id: 10, feature: "Approve Leaves" },
    { id: 11, feature: "Student Leave Management" },
    { id: 12, feature: "Stay Back/Extra Session" },
    { id: 13, feature: "To do List" },
    { id: 14, feature: "My Diary" },
    { id: 15, feature: "Library" },
    { id: 16, feature: "Offline Assessment" },
    { id: 17, feature: "Side Bar" },
    { id: 18, feature: "My Attendance" },
    { id: 19, feature: "Notification" },
    { id: 20, feature: "Notice Board" },
    { id: 21, feature: "Channel List" },
    { id: 22, feature: "Communication" },
    { id: 23, feature: "Settings" },
    { id: 24, feature: "Profile" },
    { id: 25, feature: "LogOut" }
];

const studentsAppFeatures = [
    { id: 1, feature: "Dashboard" },
    { id: 2, feature: "E-Learning" },
    { id: 3, feature: "Your Activities" },
    { id: 4, feature: "Assignments" },
    { id: 5, feature: "Assessments" },
    { id: 6, feature: "Timetable" },
    { id: 7, feature: "More" },
    { id: 8, feature: "Track School Bus" },
    { id: 9, feature: "Route" },
    { id: 10, feature: "Authorised Person" },
    { id: 11, feature: "My Diary" },
    { id: 12, feature: "Forum" },
    { id: 13, feature: "Feed" },
    { id: 14, feature: "Notification" },
    { id: 15, feature: "Cashless Wallet" },
    { id: 16, feature: "Notice Board" },
    { id: 17, feature: "Library" },
    { id: 18, feature: "Chat" },
    { id: 19, feature: "Todo" },
    { id: 20, feature: "SideBar" },
    { id: 21, feature: "Attendance" },
    { id: 22, feature: "Syllabus" },
    { id: 23, feature: "Profile" },
    { id: 24, feature: "Language" },
    { id: 25, feature: "Terms & Condition" },
    { id: 26, feature: "LogOut" }
];

export default function AppFeatures() {
    return (
        <>
            <div className="w-full bg-white relative shadow-[0_0_100px_rgba(0,0,0,0.1)] z-[1] swipercarousel-navigation">
                <Swiper navigation={true} autoHeight={true} modules={[Navigation]} className="mySwiper">
                    <SwiperSlide>
                        <div className="w-full relative">
                            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                                <div className="lg:w-1/2 md:w-full py-24 lg:min-h-[50vw] lg:ml-[50%] lg:pl-16">
                                    <h4 className="text-primary text-lg font-semibold uppercase tracking-widest">Our App Features</h4>
                                    <h2 className="text-4xl sm:text-5xl font-bold mt-2 mb-7">Parent App</h2>
                                    <ul className="grid grid-cols-2 gap-1 text-lg mb-10">
                                        {parentAppFeatures.map((feature) => (
                                            <li className="relative pl-8" key={feature.id}>
                                                <span className="absolute top-1 left-0 w-5 h-5"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="#ff7401"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z" /></svg></span>
                                                <span className="text-gray-700">{feature.feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href="/parents-app"
                                        className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-base font-medium text-white hover:bg-orange-600 lg:px-7"
                                    >
                                        Know more
                                        <span className="w-4 ml-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#fff" /></svg>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <div className="relateive lg:absolute top-0 left-0 bottom-0 w-full lg:w-1/2 h-[100vw] lg:h-full bg-[url('/images/app-feature-img1.webp')] bg-cover bg-no-repeat bg-[center]">
                                <div className="absolute top-6 right-[-2rem] w-36 h-36 opacity-50 lg:opacity-100">
                                    <img src="/images/app-feature-graphic.svg" alt="YellowCalf" />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-full relative">
                            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                                <div className="lg:w-1/2 md:w-full py-24 lg:min-h-[50vw] lg:ml-[50%] lg:pl-16">
                                    <h4 className="text-primary text-lg font-semibold uppercase tracking-widest">Our App Features</h4>
                                    <h2 className="text-4xl sm:text-5xl font-bold mt-2 mb-7">Teacher&apos;s App</h2>
                                    <ul className="grid grid-cols-2 gap-1 text-lg mb-10">
                                        {teachersAppFeatures.map((feature) => (
                                            <li className="relative pl-8" key={feature.id}>
                                                <span className="absolute top-1 left-0 w-5 h-5"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="#ff7401"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z" /></svg></span>
                                                <span className="text-gray-700">{feature.feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href="/app-for-teachers"
                                        className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-base font-medium text-white hover:bg-orange-600 lg:px-7"
                                    >
                                        Know more
                                        <span className="w-4 ml-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#fff" /></svg>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <div className="relateive lg:absolute top-0 left-0 bottom-0 w-full lg:w-1/2 h-[100vw] lg:h-full bg-[url('/images/app-feature-img2.webp')] bg-cover bg-no-repeat bg-[center]">
                                <div className="absolute top-6 right-[-2rem] w-36 h-36 opacity-50 lg:opacity-100">
                                    <img src="/images/app-feature-graphic.svg" alt="YellowCalf" />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-full relative">
                            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                                <div className="lg:w-1/2 md:w-full py-24 lg:min-h-[50vw] lg:ml-[50%] lg:pl-16">
                                    <h4 className="text-primary text-lg font-semibold uppercase tracking-widest">Our App Features</h4>
                                    <h2 className="text-4xl sm:text-5xl font-bold mt-2 mb-7">Student&apos;s App</h2>
                                    <ul className="grid grid-cols-2 gap-1 text-lg mb-10">
                                        {studentsAppFeatures.map((feature) => (
                                            <li className="relative pl-8" key={feature.id}>
                                                <span className="absolute top-1 left-0 w-5 h-5"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="#ff7401"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z" /></svg></span>
                                                <span className="text-gray-700">{feature.feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href="/student-app"
                                        className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-base font-medium text-white hover:bg-orange-600 lg:px-7"
                                    >
                                        Know more
                                        <span className="w-4 ml-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#fff" /></svg>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <div className="relateive lg:absolute top-0 left-0 bottom-0 w-full lg:w-1/2 h-[100vw] lg:h-full bg-[url('/images/app-feature-img3.webp')] bg-cover bg-no-repeat bg-[center]">
                                <div className="absolute top-6 right-[-2rem] w-36 h-36 opacity-50 lg:opacity-100">
                                    <img src="/images/app-feature-graphic.svg" alt="YellowCalf" />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </>
    )
}
