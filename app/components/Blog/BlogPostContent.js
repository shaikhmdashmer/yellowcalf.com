'use client';
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import { WPBACKEND_WEBSITE_URL } from "../../config";
import LeftSidebar from "./LeftSidebar";
import RightSidebar from "./RightSidebar";

export default function BlogPostContent({ postTitle, description, imageUrl, content, date, author, categories }) {
    return (
        <>
            <div className="relative isolate bg-white pb-[60px] pt-[120px] dark:bg-dark lg:pt-[180px] overflow-hidden shadow-[0px_0px_150px_rgba(0,0,0,0.1)] z-[1]">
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
                        <div className="w-full px-4 flex items-center">
                            <div className="hero-content">
                                <h1 className="mb-0 text-4xl font-bold !leading-[1.208] text-dark sm:text-[42px] lg:text-[40px] xl:text-5xl" dangerouslySetInnerHTML={{ __html: postTitle }}>
                                </h1>
                                <ul className="flex flex-col lg:flex-row items-start mt-5 text-gray-500 gap-3 lg:gap-10">
                                    <li className="inline-flex gap-2 items-center">
                                        <div className="w-5 h-5">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M128 0c17.7 0 32 14.3 32 32l0 32 128 0 0-32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 32 48 0c26.5 0 48 21.5 48 48l0 48L0 160l0-48C0 85.5 21.5 64 48 64l48 0 0-32c0-17.7 14.3-32 32-32zM0 192l448 0 0 272c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 192zm64 80l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm128 0l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM64 400l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zm112 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16z" fill="#6b7280" /></svg>
                                        </div>
                                        <div className="text-base">
                                            {new Date(date).toLocaleDateString("en-US", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                            })}
                                        </div>
                                    </li>
                                    <li className="inline-flex gap-2 items-center">
                                        <div className="w-5 h-5">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M304 128a80 80 0 1 0 -160 0 80 80 0 1 0 160 0zM96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM49.3 464l349.5 0c-8.9-63.3-63.3-112-129-112l-91.4 0c-65.7 0-120.1 48.7-129 112zM0 482.3C0 383.8 79.8 304 178.3 304l91.4 0C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7L29.7 512C13.3 512 0 498.7 0 482.3z" fill="#6b7280" /></svg>
                                        </div>
                                        <div className="text-base" dangerouslySetInnerHTML={{ __html: author }}></div>
                                    </li>
                                    <li className="inline-flex gap-2 lg:items-center">
                                        <div className="w-5 h-5">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M40 48C26.7 48 16 58.7 16 72l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24L40 48zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM16 232l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0z" fill="#6b7280" /></svg>
                                        </div>
                                        <div className="inline-flex gap-2 lg:flex-row flex-col">
                                            {categories.map((categories, index) => (
                                                <div className="inline-flex text-base" key={index}>
                                                    <Link href={`/${categories.slug}`} className="hover:underline">
                                                        <span dangerouslySetInnerHTML={{ __html: categories.name }}></span>
                                                    </Link>,
                                                </div>
                                            ))}
                                        </div>

                                        {/* <div className="text-base" dangerouslySetInnerHTML={{ __html: categories.name }}></div> */}
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex w-full relative shadow-[0px_0px_150px_rgba(0,0,0,0.1)]">

                <div className="w-full flex flex-col lg:flex-row">
                    <div className="basis-full lg:basis-1/5 order-2 lg:order-1">
                        <LeftSidebar />
                    </div>
                    <div className="basis-full lg:basis-[60%] order-1 lg:order-2">
                        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-10" id="blogpost-content">
                            <div className="mb-5">
                                <a href="https://educationalmobileapps.com/educational-app/?utm_source=Edsys_blog&utm_medium=top_banner&utm_campaign=lead-gen" target="_blank" rel="noreferrer">
                                    <img src="/images/cost-cal.jpg" alt="cost-calculator" className="w-full" />
                                </a>
                            </div>
                            <div className="mb-5">
                                {imageUrl &&
                                    <Image
                                        src={imageUrl}
                                        alt={postTitle}
                                        width={900}
                                        height={900}
                                        priority
                                        className="w-full"
                                    />
                                }
                            </div>
                            <div dangerouslySetInnerHTML={{ __html: content }}></div>
                        </div>
                    </div>
                    <div className="basis-full lg:basis-1/5 order-3">
                        <RightSidebar />
                    </div>
                </div>

            </div>
        </>
    );
}