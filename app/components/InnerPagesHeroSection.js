'use client';
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

export default function InnerPagesHeroSection({ pageTitle, description, imageUrl }) {

    return (
        <>
            <div className="innerpage-herosection relative isolate bg-white pb-[60px] pt-[120px] dark:bg-dark lg:pt-[180px] overflow-hidden shadow-[0px_0px_150px_rgba(0,0,0,0.1)] z-[1]">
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

                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="-mx-4 flex flex-wrap">
                        <div className="w-full px-4 lg:w-5/12 flex items-center">
                            <div className="hero-content">
                                <h1 className="mb-5 text-4xl font-bold !leading-[1.208] text-dark sm:text-[42px] lg:text-[40px] xl:text-5xl" dangerouslySetInnerHTML={{ __html: pageTitle }}>
                                </h1>
                                <div className="mb-8 max-w-[480px] text-lg text-gray-700 font-normal" dangerouslySetInnerHTML={{ __html: description }}>
                                </div>
                                <ul className="flex flex-wrap gap-2 items-center">
                                    <li>
                                        <Link
                                            href="/contact-us"
                                            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-base font-medium text-white hover:bg-orange-600 lg:px-7"
                                        >
                                            Get a Quote
                                            <span className="w-4 ml-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#fff" /></svg>
                                            </span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/contact-us"
                                            className="group inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-center text-base font-medium text-black hover:bg-gray-100 hover:text-black lg:px-7 border border-primary"
                                        >
                                            Enquire Now
                                            <span className="w-4 ml-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#FF7401" /></svg>
                                            </span>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="hidden px-4 lg:block lg:w-1/12"></div>
                        <div className="w-full px-4 lg:w-6/12 pt-10 lg:pt-0">
                            <div className="w-full h-0 pb-[100%] rounded-full relative">
                                {imageUrl &&
                                    <Image
                                        src={imageUrl}
                                        alt={pageTitle}
                                        width={900}
                                        height={900}
                                        priority
                                        className="w-full h-full object-cover rounded-full absolute top-0 left-0 right-0 bottom-0"
                                    />
                                }
                                <span className="absolute bottom-8 left-8 z-[1]">
                                    <svg
                                        width="93"
                                        height="93"
                                        viewBox="0 0 93 93"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <circle cx="2.5" cy="2.5" r="2.5" fill="#FF7401" />
                                        <circle cx="2.5" cy="24.5" r="2.5" fill="#FF7401" />
                                        <circle cx="2.5" cy="46.5" r="2.5" fill="#FF7401" />
                                        <circle cx="2.5" cy="68.5" r="2.5" fill="#FF7401" />
                                        <circle cx="2.5" cy="90.5" r="2.5" fill="#FF7401" />
                                        <circle cx="24.5" cy="2.5" r="2.5" fill="#FF7401" />
                                        <circle cx="24.5" cy="24.5" r="2.5" fill="#FF7401" />
                                        <circle cx="24.5" cy="46.5" r="2.5" fill="#FF7401" />
                                        <circle cx="24.5" cy="68.5" r="2.5" fill="#FF7401" />
                                        <circle cx="24.5" cy="90.5" r="2.5" fill="#FF7401" />
                                        <circle cx="46.5" cy="2.5" r="2.5" fill="#FF7401" />
                                        <circle cx="46.5" cy="24.5" r="2.5" fill="#FF7401" />
                                        <circle cx="46.5" cy="46.5" r="2.5" fill="#FF7401" />
                                        <circle cx="46.5" cy="68.5" r="2.5" fill="#FF7401" />
                                        <circle cx="46.5" cy="90.5" r="2.5" fill="#FF7401" />
                                        <circle cx="68.5" cy="2.5" r="2.5" fill="#FF7401" />
                                        <circle cx="68.5" cy="24.5" r="2.5" fill="#FF7401" />
                                        <circle cx="68.5" cy="46.5" r="2.5" fill="#FF7401" />
                                        <circle cx="68.5" cy="68.5" r="2.5" fill="#FF7401" />
                                        <circle cx="68.5" cy="90.5" r="2.5" fill="#FF7401" />
                                        <circle cx="90.5" cy="2.5" r="2.5" fill="#FF7401" />
                                        <circle cx="90.5" cy="24.5" r="2.5" fill="#FF7401" />
                                        <circle cx="90.5" cy="46.5" r="2.5" fill="#FF7401" />
                                        <circle cx="90.5" cy="68.5" r="2.5" fill="#FF7401" />
                                        <circle cx="90.5" cy="90.5" r="2.5" fill="#FF7401" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}