"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ReactPaginate from "react-paginate";
import { WPBACKEND_WEBSITE_URL } from "../../config";
import LeftSidebar from "./LeftSidebar";
import RightSidebar from "./RightSidebar";

export default function CategoryPageContent({ categoryTitle, count, description, slug, databaseId }) {
    const [posts, setPosts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true); // Loading state
    const itemsPerPage = 10; // Number of posts per page

    // Fetch blog posts using WordPress REST API
    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true); // Start loading
            try {
                const response = await fetch(`${WPBACKEND_WEBSITE_URL}wp-json/wp/v2/posts?categories=${databaseId}&page=${currentPage}&per_page=${itemsPerPage}`);

                if (!response.ok) {
                    throw new Error("Failed to fetch posts");
                }

                const data = await response.json();
                const totalPages = response.headers.get("X-WP-TotalPages");

                setPosts(data);
                setTotalPages(Number(totalPages));
            } catch (error) {
                console.error("Error fetching posts:", error);
            } finally {
                setLoading(false); // Stop loading
            }
        };

        if (databaseId) {
            fetchPosts();
        }
    }, [databaseId, currentPage]);

    // Handle page change
    const handlePageChange = ({ selected }) => {
        setCurrentPage(selected + 1);
        window.scrollTo({
            top: document.getElementById("post-section").offsetTop - 100, // Adjust for header spacing
            behavior: "smooth",
        });
    };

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
                            <div className="flex flex-col lg:flex-row w-full justify-between items-center gap-5 lg:gap-0">
                                <h1 className="mb-0 text-4xl font-bold text-dark" dangerouslySetInnerHTML={{ __html: categoryTitle }}></h1>
                                <div className="inline-flex gap-1 text-gray-500 text-lg font-semibold rounded-full px-4 py-2 border border-gray-300">
                                    <div dangerouslySetInnerHTML={{ __html: count }}></div>
                                    <span>posts</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Blog Posts List */}
            <div className="flex w-full relative shadow-[0px_0px_150px_rgba(0,0,0,0.1)]" id="post-section">

                <div className="w-full flex flex-col lg:flex-row">
                    <div className="basis-full lg:basis-1/5">
                        <LeftSidebar />
                    </div>
                    <div className="basis-full lg:basis-[60%]">
                        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-10">
                            <div className="grid grid-cols-1 gap-6">
                                {loading ? (
                                    <p className="flex items-center justify-center text-center text-black text-xl">Loading... <span className="loader-lds-ripple"><span></span><span></span></span></p>
                                ) : (
                                    posts.map((post) => (
                                        <div key={post.id} className="flex bg-white border border-gray-200 rounded-lg overflow-hidden">
                                            {/* Featured Image */}
                                            {post.featured_media && (
                                                <div className="w-full lg:w-[30%]">
                                                    <Link href={`/${post.slug}`} className="hover:opacity-[0.9]">
                                                        <Image
                                                            src={post.fimg_url || "/images/cta-section-img1.webp"}
                                                            alt={post.title.rendered}
                                                            width={300}
                                                            height={200}
                                                            className="w-full h-auto object-cover"
                                                        />
                                                    </Link>
                                                </div>
                                            )}

                                            {/* Post Content */}
                                            <div className="w-full lg:w-[70%]">
                                                <div className="py-5 px-6">
                                                    <h2 className="font-semibold mb-2">
                                                        <Link className="text-2xl hover:text-gray-600" href={`/${post.slug}`} dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                                                    </h2>

                                                    {/* Date */}
                                                    <p className="text-gray-500 text-sm mb-2">
                                                        {new Date(post.date).toLocaleDateString("en-US", {
                                                            day: "numeric",
                                                            month: "long",
                                                            year: "numeric",
                                                        })}
                                                    </p>

                                                    {/* Excerpt */}
                                                    <div className="text-gray-700 mb-4" dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}></div>

                                                    {/* Read More Button */}
                                                    <Link href={`/${post.slug}`} className="text-primary font-bold">
                                                        Read More →
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && !loading && (
                                <div className="mt-10 flex justify-center">
                                    <ReactPaginate
                                        previousLabel={"← Previous"}
                                        nextLabel={"Next →"}
                                        breakLabel={"..."}
                                        pageCount={totalPages}
                                        marginPagesDisplayed={2}
                                        pageRangeDisplayed={3}
                                        onPageChange={handlePageChange}
                                        containerClassName={"flex space-x-2"}
                                        pageClassName={"px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100"}
                                        activeClassName={"bg-primary text-white"}
                                        previousClassName={"px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100"}
                                        nextClassName={"px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100"}
                                        disabledClassName={"opacity-50 cursor-not-allowed"}
                                        forcePage={currentPage - 1}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="basis-full lg:basis-1/5">
                        <RightSidebar />
                    </div>
                </div>
            </div>
        </>
    );
}