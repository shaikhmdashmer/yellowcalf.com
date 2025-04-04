'use client';
import Link from "next/link";
import React, { useState } from "react";

export default function Testimonials() {
    return (
        <>
            <section className="relative isolate overflow-hidden bg-white px-6 py-24 sm:py-32 lg:px-8 shadow-[0_10px_50px_rgba(0,0,0,0.1)]">
                <div className="absolute top-[15%] left-1/2 -z-1 -translate-x-1/2 text-gray-500 uppercase text-7xl font-semibold opacity-[0.07]">
                    Testimonials
                </div>
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,var(--color-indigo-100),white)] opacity-20" />
                <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white ring-1 shadow-xl shadow-indigo-600/10 ring-indigo-50 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />
                <div className="mx-auto max-w-2xl lg:max-w-4xl">
                    <img
                        alt="YellowCalf"
                        src="/images/logo.svg"
                        className="mx-auto h-12"
                    />
                    <figure className="mt-10">
                        <blockquote className="text-center text-xl/8 font-semibold text-gray-900 sm:text-2xl/9">
                            <p>
                                &quot;YellowCalf&apos;s Educational app has transformed our school&apos;s communication and efficiency. We can now track student attendance and bus locations in real-time, making our operations smoother than ever before.&quot;
                            </p>
                        </blockquote>
                        <figcaption className="mt-10">
                            <img
                                alt="YellowCalf"
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                                className="mx-auto size-10 rounded-full"
                            />
                            <div className="mt-4 flex items-center justify-center space-x-3 text-base">
                                <div className="font-semibold text-gray-900">Sarah Johnson</div>
                                <svg width={3} height={3} viewBox="0 0 2 2" aria-hidden="true" className="fill-gray-900">
                                    <circle r={1} cx={1} cy={1} />
                                </svg>
                                <div className="text-gray-600">Principal, Greenfield School</div>
                            </div>
                        </figcaption>
                    </figure>
                </div>
            </section>
        </>
    )
}
