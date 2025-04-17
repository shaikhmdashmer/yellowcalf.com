import React from "react";
import Image from "next/image";
import AdvancedEducationSearch from "../components/WorldEducationalList/AdvancedEducationSearch";
import IndustryList from "../components/WorldEducationalList/IndustryList";

export const metadata = {
    title: "Comprehensive Global Educational Directory List Find Your Pat",
    description:
        "Explore a global directory of educational streams tailored for students, parents, and educators. This resource provides detailed insights across various fields, including arts, science, engineering, and vocational courses, supporting informed decisions for future academic and career pursuits.",
    keywords: [
        "Marketing Agency",
        "Branding Agency",
        "Advertising and Integrated Marketing",
        "Brand Creation Agency & Strategy Specialists",
        "Digital Marketing Services",
        "Public Relations",
        "Production",
        "Qualitative Market Research",
        "Graphic Design Agency",
        "Website Development Agency",
        "EVENT PLANNING, MARKETING, AND MANAGEMENT",
    ],
    authors: [{ name: "Comprehensive Global Educational Directory List Find Your Pat" }],
    robots: "index, follow",
    openGraph: {
        title: "Comprehensive Global Educational Directory List Find Your Pat",
        description:
            "Explore a global directory of educational streams tailored for students, parents, and educators. This resource provides detailed insights across various fields, including arts, science, engineering, and vocational courses, supporting informed decisions for future academic and career pursuits.",
        url: "https://www.yellowcalf.com",
        siteName: "Comprehensive Global Educational Directory List Find Your Pat",
        images: [
            {
                url: "https://www.yellowcalf.com/images/favicon.png",
                width: 1200,
                height: 630,
                alt: "Explore a global directory of educational streams tailored for students, parents, and educators. This resource provides detailed insights across various fields, including arts, science, engineering, and vocational courses, supporting informed decisions for future academic and career pursuits.",
            },
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Explore a global directory of educational streams tailored for students, parents, and educators. This resource provides detailed insights across various fields, including arts, science, engineering, and vocational courses, supporting informed decisions for future academic and career pursuits.",
        description:
            "Explore a global directory of educational streams tailored for students, parents, and educators. This resource provides detailed insights across various fields, including arts, science, engineering, and vocational courses, supporting informed decisions for future academic and career pursuits.",
        images: ["https://www.yellowcalf.com/images/favicon.png"],
    },
};

export default function WorldEducationalList() {
    return (
        <div>
         <IndustryList/>
        </div>
    );
}