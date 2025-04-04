import Image from "next/image";
import HeroSection from "./components/HeroSection";
import FeatureSection from "./components/FeatureSection";
import OurApp from "./components/OurApp";
import CTASections from "./components/CTASections";
import AppHighlights from "./components/AppHighlights";
import HeaderSections from "./components/HeaderSections";
import Testimonials from "./components/Testimonials";
import AppFeatures from "./components/AppFeatures";

export const metadata = {
  title: "YellowCalf | Empowering Education Through Innovative Technology",
  description:
     "At YellowCalf, we revolutionize the educational experience for students, teachers, and parents with our cutting-edge EdTech solutions. Our flagship app, YellowCalf, simplifies communication and enhances engagement through features like real-time bus tracking and attendance management.",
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
  authors: [{ name: "YellowCalf | Empowering Education Through Innovative Technology" }],
  robots: "index, follow",
  openGraph: {
     title: "YellowCalf | Empowering Education Through Innovative Technology",
     description:
        "At YellowCalf, we revolutionize the educational experience for students, teachers, and parents with our cutting-edge EdTech solutions. Our flagship app, YellowCalf, simplifies communication and enhances engagement through features like real-time bus tracking and attendance management.",
     url: "https://www.yellowcalf.com",
     siteName: "YellowCalf | Empowering Education Through Innovative Technology",
     images: [
        {
           url: "https://www.yellowcalf.com/images/favicon.png",
           width: 1200,
           height: 630,
           alt: "At YellowCalf, we revolutionize the educational experience for students, teachers, and parents with our cutting-edge EdTech solutions. Our flagship app, YellowCalf, simplifies communication and enhances engagement through features like real-time bus tracking and attendance management.",
        },
     ],
     type: "website",
  },
  twitter: {
     card: "summary_large_image",
     title: "At YellowCalf, we revolutionize the educational experience for students, teachers, and parents with our cutting-edge EdTech solutions. Our flagship app, YellowCalf, simplifies communication and enhances engagement through features like real-time bus tracking and attendance management.",
     description:
        "At YellowCalf, we revolutionize the educational experience for students, teachers, and parents with our cutting-edge EdTech solutions. Our flagship app, YellowCalf, simplifies communication and enhances engagement through features like real-time bus tracking and attendance management.",
     images: ["https://www.yellowcalf.com/images/favicon.png"],
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeatureSection />
      <OurApp />
      <AppFeatures />
      <CTASections />
      <AppHighlights />
      <HeaderSections />
      <Testimonials />
    </>
  );
}
