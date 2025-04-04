'use client';
import Link from "next/link";
import React, { useState } from "react";

const ArrowIconRight = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#FF7401" /></svg>
);

export default function HeaderSections() {
    return (
        <div className="relative isolate overflow-hidden bg-black py-24 sm:py-32">
            <img src="/images/banner-fullimg.webp" alt="YellowCalf" className="absolute inset-0 -z-10 h-full w-full object-cover object-top opacity-[0.3]" />
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto">
                    <h2 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">What&apos;s New on YellowCalf</h2>
                    <p className="mt-8 text-lg font-medium text-pretty text-gray-300 sm:text-xl/8 relative pl-10">
                        <span className="absolute top-1 left-1 size-5 text-primary">
                            <ArrowIconRight />
                        </span>
                        Deprive Students from taking Money to School! Go Cashless with YellowCalf
                    </p>
                    <p className="mt-3 text-lg font-medium text-pretty text-gray-300 sm:text-xl/8 relative pl-10">
                        <span className="absolute top-1 left-1 size-5 text-primary">
                            <ArrowIconRight />
                        </span>
                        Simplify your Assignment Tasks with YellowCalf Assignment Management system
                    </p>
                    <p className="mt-3 text-lg font-medium text-pretty text-gray-300 sm:text-xl/8 relative pl-10">
                        <span className="absolute top-1 left-1 size-5 text-primary">
                            <ArrowIconRight />
                        </span>
                        Go Virtual with YellowCalf Video Conferencing Feature
                    </p>
                    <Link
                        href="/contact-us"
                        className="mt-10 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-base font-medium text-white hover:bg-orange-600 lg:px-7"
                    >
                        Build your app now
                        <span className="w-4 ml-2">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" fill="#fff" /></svg>
                        </span>
                    </Link>
                </div>
            </div>
        </div>
    )
}
