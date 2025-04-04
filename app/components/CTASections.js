'use client';
import Link from "next/link";
import React, { useState } from "react";

export default function CTASections() {
    return (
        <>
            <section className="w-full bg-gray-100 py-24 relative isolate overflow-hidden">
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
                    <div className="relative isolate overflow-hidden bg-primary px-6 pt-16 shadow-2xl sm:rounded-3xl sm:px-16 md:pt-24 lg:flex lg:gap-x-20 lg:px-24 lg:pt-0">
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
                        <div className="mx-auto max-w-md text-center lg:mx-0 lg:flex-auto lg:py-32 lg:text-left">
                            <h2 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
                                Ease up your School Management Hassles with our Latest Tech
                            </h2>
                            {/* <p className="mt-6 text-lg/8 text-pretty text-gray-300">
                                The YellowCalf app revolutionizes communication and management for students, teachers, and parents. With features like real-time bus tracking, attendance monitoring, and instant notifications, staying informed has never been easier.
                            </p> */}
                            <div className="mt-10 flex items-center justify-center gap-x-3 lg:justify-start">
                                <Link
                                    href="/contact-us"
                                    className="rounded-full bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    Enquire with Us
                                </Link>
                                <a
                                    href="tel:+91 811 386 7000"
                                    className="rounded-full bg-transparent px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs border border-white hover:bg-gray-100 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    Call Now +91 811 386 7000
                                </a>
                            </div>
                        </div>
                        <div className="flex items-center justify-center lg:absolute top-0 right-0 bottom-0 lg:w-[50%] lg:h-full bg-[url('/images/cta-section-img1.webp')] bg-cover mt-10 rounded-t-lg lg:mt-0 lg:rounded-[50px_0_0_50px]">
                            {/* <img
                                alt="YellowCalf"
                                src="/images/cta-sectionimg.svg"
                                className="object-contain"
                            /> */}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
