'use client';
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import { WPBACKEND_WEBSITE_URL } from "../config";

export default function InnerPageContent({ pageContent, pageId }) {

    console.log('databaseId', pageId);

    useEffect(() => {
        // Array of stylesheets to add
        const stylesheets = [
            {
                id: `elementor-post-${pageId}-css`,
                href: `${WPBACKEND_WEBSITE_URL}wp-content/uploads/elementor/css/post-${pageId}.css`,
            },
        ];

        // Add each stylesheet to the document head
        stylesheets.forEach(({ id, href }) => {
            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.id = id;
            link.href = href;
            link.media = "all";
            document.head.appendChild(link);
        });

        // Cleanup function to remove stylesheets when leaving the page
        return () => {
            stylesheets.forEach(({ id }) => {
                const link = document.getElementById(id);
                if (link) {
                    document.head.removeChild(link);
                }
            });
        };
    }, []);

    return (
        <>
            <div id="elementorpagedata" className="w-full relative overflow-hidden" dangerouslySetInnerHTML={{ __html: pageContent }}></div>
        </>
    );
}