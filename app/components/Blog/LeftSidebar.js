"use client";
import React from "react";
import Link from "next/link";
import useSWR from 'swr';
import FetcherSWR from "./FetcherSWR";
import { WPBACKEND_WEBSITE_URL } from "../../config";

const GET_CATEGORIES_QUERY = `
    query GetCategories {
        categories(first: 200) {
            nodes {
                count
                databaseId
                name
                slug
            }
        }
        totalPosts
    }
`;

export default function LeftSidebar() {
    // Use SWR to fetch categories from GraphQL API
    const { data, error } = useSWR([`${WPBACKEND_WEBSITE_URL}graphql`, GET_CATEGORIES_QUERY], ([url, query]) => FetcherSWR(url, query));

    if (error) return <p>Failed to load categories</p>;
    if (!data) return (
        <>
            <div className="px-6 lg:px-8 py-16">
                <p>Loading...</p>
            </div>
        </>
    )

    return (
        <div className="px-6 lg:px-8 py-10">
            <div className="bg-gray-50 rounded-lg p-5 border border-gray-100">
                <h2 className="text-xl font-bold mb-3">Categories ({data.data.totalPosts} blogs)</h2>
                <ul>
                    {data.data.categories.nodes.map((category) => (
                        <li key={category.databaseId} className="py-1">
                            <Link href={`/${category.slug}`} className="text-black hover:underline hover:text-primary">
                                {category.name} <span className="text-gray-400">({category.count})</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}