'use client';
import Link from "next/link";
import React, { useState } from "react";

const ArrowIconRight = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#FF7401" /></svg>
);

const features = [
    {
        description: 'Integrated backend system',
        icon: ArrowIconRight,
    },
    {
        description: 'Support multiple devices',
        icon: ArrowIconRight,
    },
    {
        description: 'Cloud based e-learning system',
        icon: ArrowIconRight,
    },
    {
        description: 'User friendly UI',
        icon: ArrowIconRight,
    },
    {
        description: 'Customized plan',
        icon: ArrowIconRight,
    },
    {
        description: 'Secure login for all users',
        icon: ArrowIconRight,
    },
    {
        description: 'Secure online payments & more...',
        icon: ArrowIconRight,
    },
];

export default function AppHighlights() {
    return (
        <>
            {/* Features */}
            <div className="overflow-hidden bg-gray-50 py-24 relative z-[1]">
                <div className="banneranimation1"></div>
                <div className="banneranimation2"></div>
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 items-center relative">
                        <div className="feature-animation absolute top-[-50%] left-[28%] z-[-1] scale-[2]">
                            <svg xmlns="http://www.w3.org/2000/svg" className="dotted-circle" width="352" height="352" overflow="visible">
                                <circle cx="176" cy="176" r="174" fill="none" stroke="#FF7401" strokeWidth="2" strokeMiterlimit="10" strokeDasharray="12.921,11.9271" className="w-full h-full" />
                            </svg>
                        </div>
                        <img
                            alt="YellowCalf"
                            src="/images/edu-phones.webp"
                            width={2432}
                            height={1442}
                            className="w-full"
                        />
                        <div className="lg:pt-4 lg:pl-8">
                            <div className="lg:max-w-lg">
                                <h2 className="mt-2 mb-3 text-3xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-4xl">
                                    Education App Development
                                    Company
                                </h2>
                                <h3 className="text-2xl">An appealing way to revolutionize scholastic experience</h3>
                                <p className="mt-5 leading-relaxed text-base text-gray-600">Our education apps are a blend of exclusive and customizable features & designs with a touch of innovative ideas and uniqueness. Let&apo;s build yours</p>
                                <h2 className="mt-2 mb-3 text-3xl font-semibold tracking-tight text-pretty text-gray-900">Our Educational App Highlights</h2>
                                <dl className="mt-5 mb-8 max-w-xl space-y-2 text-base/7 text-gray-600 lg:max-w-none">
                                    {features.map((feature) => (
                                        <div key={feature.description} className="relative pl-10">
                                            <dt className="inline font-semibold text-gray-900">
                                                <div className="absolute top-1 left-1 size-5 text-primary">
                                                    <feature.icon />
                                                </div>
                                            </dt>{' '}
                                            <dd className="inline">{feature.description}</dd>
                                        </div>
                                    ))}
                                </dl>
                                <Link
                                    href="/contact-us"
                                    className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-base font-medium text-white hover:bg-orange-600 lg:px-7"
                                >
                                    Build your app now
                                    <span className="w-4 ml-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#fff" /></svg>
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
