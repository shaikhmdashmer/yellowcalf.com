"use client";
import React from "react";
import Link from "next/link";
import useSWR from 'swr';
import FetcherSWR from "./FetcherSWR";
import { WPBACKEND_WEBSITE_URL } from "../../config";

const GET_RECENTBLOGS = `
    query RecentBlogs {
        posts(first: 5) {
            nodes {
                title
                slug
            }
        }
    }
`;

export default function RightSidebar() {
    // Use SWR to fetch categories from GraphQL API
    const { data, error } = useSWR([`${WPBACKEND_WEBSITE_URL}graphql`, GET_RECENTBLOGS], ([url, query]) => FetcherSWR(url, query));

    if (error) return <p>Failed to load Recent Blogs</p>;
    if (!data) return (
        <>
            <div className="px-6 lg:px-8 py-16">
                <p>Loading...</p>
            </div>
        </>
    )

    return (
        <div className="px-6 lg:px-8 py-10">
            <div className="bg-gray-50 rounded-lg border border-gray-100">
                <h2 className="text-xl font-bold mb-3 px-5 pt-5">Recent Blogs</h2>
                <ul>
                    {data.data.posts.nodes.map((post) => (
                        <li key={post.slug} className="pl-10 pr-5 py-4 border-b border-gray-200 last:border-none relative">
                            <span className="absolute top-6 left-5 size-2 border border-primary rounded-full"></span>
                            <Link href={`/${post.slug}`} className="text-black hover:underline hover:text-primary">
                                {post.title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Our Softwares */}
            <div className="flex gap-5">
                <div className="mt-10 flex flex-wrap -mx-2 gap-y-4">
                    <h2 className="text-xl font-bold mb-3 px-5 pt-5">Our Softwares</h2>
                    <div className="w-full px-2 flex">
                        <div className="flex border-2 rounded-lg bg-white border-orange-200 border-opacity-50 p-5 flex-1 min-w-0">
                            <div className="flex flex-row gap-0 items-center">
                                <div className="w-16 h-16 mr-5 sm:mb-0 inline-flex items-center justify-center rounded-full bg-primary text-white flex-shrink-0">
                                    <div className="w-1/2 h-1/2">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                            <path d="M152.1 38.2c9.9 8.9 10.7 24 1.8 33.9l-72 80c-4.4 4.9-10.6 7.8-17.2 7.9s-12.9-2.4-17.6-7L7 113C-2.3 103.6-2.3 88.4 7 79s24.6-9.4 33.9 0l22.1 22.1 55.1-61.2c8.9-9.9 24-10.7 33.9-1.8zm0 160c9.9 8.9 10.7 24 1.8 33.9l-72 80c-4.4 4.9-10.6 7.8-17.2 7.9s-12.9-2.4-17.6-7L7 273c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l22.1 22.1 55.1-61.2c8.9-9.9 24-10.7 33.9-1.8zM224 96c0-17.7 14.3-32 32-32l224 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32zm0 160c0-17.7 14.3-32 32-32l224 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32zM160 416c0-17.7 14.3-32 32-32l288 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0c-17.7 0-32-14.3-32-32zM48 368a48 48 0 1 1 0 96 48 48 0 1 1 0-96z" fill="#fff"></path>
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex-grow">
                                    <h2 className="text-gray-900 text-lg title-font font-semibold mb-0"><Link href='/our-apps'>School Management Software</Link></h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-2 flex">
                        <div className="flex border-2 rounded-lg bg-white border-orange-200 border-opacity-50 p-5 flex-1 min-w-0">
                            <div className="flex flex-row gap-0 items-center">
                                <div className="w-16 h-16 mr-5 sm:mb-0 inline-flex items-center justify-center rounded-full bg-primary text-white flex-shrink-0">
                                    <div className="w-1/2 h-1/2">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512">
                                            <path d="M160 64c0-35.3 28.7-64 64-64L576 0c35.3 0 64 28.7 64 64l0 288c0 35.3-28.7 64-64 64l-239.2 0c-11.8-25.5-29.9-47.5-52.4-64l99.6 0 0-32c0-17.7 14.3-32 32-32l64 0c17.7 0 32 14.3 32 32l0 32 64 0 0-288L224 64l0 49.1C205.2 102.2 183.3 96 160 96l0-32zm0 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zM133.3 352l53.3 0C260.3 352 320 411.7 320 485.3c0 14.7-11.9 26.7-26.7 26.7L26.7 512C11.9 512 0 500.1 0 485.3C0 411.7 59.7 352 133.3 352z" fill="#fff"></path>
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex-grow">
                                    <h2 className="text-gray-900 text-lg title-font font-semibold mb-0"><Link href='/our-apps'>Teacher App</Link></h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-2 flex">
                        <div className="flex border-2 rounded-lg bg-white border-orange-200 border-opacity-50 p-5 flex-1 min-w-0">
                            <div className="flex flex-row gap-0 items-center">
                                <div className="w-16 h-16 mr-5 sm:mb-0 inline-flex items-center justify-center rounded-full bg-primary text-white flex-shrink-0">
                                    <div className="w-1/2 h-1/2">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512">
                                            <path d="M320 0a40 40 0 1 1 0 80 40 40 0 1 1 0-80zm44.7 164.3L375.8 253c1.6 13.2-7.7 25.1-20.8 26.8s-25.1-7.7-26.8-20.8l-4.4-35-7.6 0-4.4 35c-1.6 13.2-13.6 22.5-26.8 20.8s-22.5-13.6-20.8-26.8l11.1-88.8L255.5 181c-10.1 8.6-25.3 7.3-33.8-2.8s-7.3-25.3 2.8-33.8l27.9-23.6C271.3 104.8 295.3 96 320 96s48.7 8.8 67.6 24.7l27.9 23.6c10.1 8.6 11.4 23.7 2.8 33.8s-23.7 11.4-33.8 2.8l-19.8-16.7zM40 64c22.1 0 40 17.9 40 40l0 40 0 80 0 40.2c0 17 6.7 33.3 18.7 45.3l51.1 51.1c8.3 8.3 21.3 9.6 31 3.1c12.9-8.6 14.7-26.9 3.7-37.8l-15.2-15.2-32-32c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l32 32 15.2 15.2c0 0 0 0 0 0l25.3 25.3c21 21 32.8 49.5 32.8 79.2l0 78.9c0 26.5-21.5 48-48 48l-66.7 0c-17 0-33.3-6.7-45.3-18.7L28.1 393.4C10.1 375.4 0 351 0 325.5L0 224l0-64 0-56C0 81.9 17.9 64 40 64zm560 0c22.1 0 40 17.9 40 40l0 56 0 64 0 101.5c0 25.5-10.1 49.9-28.1 67.9L512 493.3c-12 12-28.3 18.7-45.3 18.7L400 512c-26.5 0-48-21.5-48-48l0-78.9c0-29.7 11.8-58.2 32.8-79.2l25.3-25.3c0 0 0 0 0 0l15.2-15.2 32-32c12.5-12.5 32.8-12.5 45.3 0s12.5 32.8 0 45.3l-32 32-15.2 15.2c-11 11-9.2 29.2 3.7 37.8c9.7 6.5 22.7 5.2 31-3.1l51.1-51.1c12-12 18.7-28.3 18.7-45.3l0-40.2 0-80 0-40c0-22.1 17.9-40 40-40z" fill="#fff"></path>
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex-grow">
                                    <h2 className="text-gray-900 text-lg title-font font-semibold mb-0"><Link href='/our-apps'>Parent App</Link></h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-2 flex">
                        <div className="flex border-2 rounded-lg bg-white border-orange-200 border-opacity-50 p-5 flex-1 min-w-0">
                            <div className="flex flex-row gap-0 items-center">
                                <div className="w-16 h-16 mr-5 sm:mb-0 inline-flex items-center justify-center rounded-full bg-primary text-white flex-shrink-0">
                                    <div className="w-1/2 h-1/2">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                            <path d="M0 128C0 92.7 28.7 64 64 64l256 0c35.3 0 64 28.7 64 64l0 256c0 35.3-28.7 64-64 64L64 448c-35.3 0-64-28.7-64-64L0 128zM559.1 99.8c10.4 5.6 16.9 16.4 16.9 28.2l0 256c0 11.8-6.5 22.6-16.9 28.2s-23 5-32.9-1.6l-96-64L416 337.1l0-17.1 0-128 0-17.1 14.2-9.5 96-64c9.8-6.5 22.4-7.2 32.9-1.6z" fill="#fff"></path>
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex-grow">
                                    <h2 className="text-gray-900 text-lg title-font font-semibold mb-0"><Link href='/our-apps'>Video Conferencing</Link></h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-2 flex">
                        <div className="flex border-2 rounded-lg bg-white border-orange-200 border-opacity-50 p-5 flex-1 min-w-0">
                            <div className="flex flex-row gap-0 items-center">
                                <div className="w-16 h-16 mr-5 sm:mb-0 inline-flex items-center justify-center rounded-full bg-primary text-white flex-shrink-0">
                                    <div className="w-1/2 h-1/2">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512">
                                            <path d="M337.8 5.4C327-1.8 313-1.8 302.2 5.4L166.3 96 48 96C21.5 96 0 117.5 0 144L0 464c0 26.5 21.5 48 48 48l272 0s0 0 0 0l-64 0 0-96c0-35.3 28.7-64 64-64l.3 0 .5 0c3.4-37.7 18.7-72.1 42.2-99.1C350.2 260 335.6 264 320 264c-48.6 0-88-39.4-88-88s39.4-88 88-88s88 39.4 88 88c0 18.3-5.6 35.3-15.1 49.4c29-21 64.6-33.4 103.1-33.4c59.5 0 112.1 29.6 144 74.8L640 144c0-26.5-21.5-48-48-48L473.7 96 337.8 5.4zM96 192l32 0c8.8 0 16 7.2 16 16l0 64c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-64c0-8.8 7.2-16 16-16zm0 128l32 0c8.8 0 16 7.2 16 16l0 64c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-64c0-8.8 7.2-16 16-16zM320 128c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-16 0 0-16c0-8.8-7.2-16-16-16zM640 368a144 144 0 1 0 -288 0 144 144 0 1 0 288 0zm-99.3-43.3c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6l-72 72c-6.2 6.2-16.4 6.2-22.6 0l-40-40c-6.2-6.2-6.2-16.4 0-22.6s16.4-6.2 22.6 0L480 385.4l60.7-60.7z" fill="#fff"></path>
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex-grow">
                                    <h2 className="text-gray-900 text-lg title-font font-semibold mb-0"><Link href='/our-apps'>Online Student Attendance</Link></h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-2 flex">
                        <div className="flex border-2 rounded-lg bg-white border-orange-200 border-opacity-50 p-5 flex-1 min-w-0">
                            <div className="flex flex-row gap-0 items-center">
                                <div className="w-16 h-16 mr-5 sm:mb-0 inline-flex items-center justify-center rounded-full bg-primary text-white flex-shrink-0">
                                    <div className="w-1/2 h-1/2">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                                            <path d="M128 0c17.7 0 32 14.3 32 32l0 32 128 0 0-32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 32 48 0c26.5 0 48 21.5 48 48l0 48L0 160l0-48C0 85.5 21.5 64 48 64l48 0 0-32c0-17.7 14.3-32 32-32zM0 192l448 0 0 272c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 192zm64 80l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm128 0l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM64 400l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zm112 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16z" fill="#fff"></path>
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex-grow">
                                    <h2 className="text-gray-900 text-lg title-font font-semibold mb-0"><Link href='/our-apps'>Timetable</Link></h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex mt-10">
                <Link href='/contact-us'>
                    <img src="/images/lookforapp-img.webp" alt="YellowCalf" className="rounded-lg" />
                </Link>
            </div>
        </div>
    );
}