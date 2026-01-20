import Link from "next/link";
import "../css/otherinnerpages.css";

export const metadata = {
    title: "Terms & Conditions | YellowCalf | Empowering Education Through Innovative Technology",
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
        title: "Terms & Conditions | YellowCalf | Empowering Education Through Innovative Technology",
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

export default async function TermsConditions() {
    return (
        <>
            <div className="relative isolate bg-white pb-[60px] pt-[120px] lg:pt-[180px] overflow-hidden shadow-[0px_0px_150px_rgba(0,0,0,0.1)] z-[1]">
                <div className="w-full mx-auto max-w-7xl px-6 lg:px-8 pt-4">
                    <h1 className="text-3xl font-bold mb-6">Terms and Conditions for Yellow Calf</h1>

                    <h2 className="text-2xl font-semibold mb-4">Platform Usage Policy</h2>

                    <p className="mb-6">
                        Yellow Calf is an e-learning platform designed to support educational institutions, teachers, students, and parents through digital learning solutions. Users are expected to access and use the platform only for lawful, educational, and personal purposes. Any misuse of the platform, including unauthorized access, data manipulation, or commercial exploitation, is strictly prohibited.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">Content Accuracy & Availability</h2>

                    <p className="mb-6">
                        Yellow Calf strives to ensure that all course materials, assessments, schedules, and learning resources available on the platform are accurate and up to date. However, content may be updated, modified, or removed at any time without prior notice to improve learning outcomes or due to academic or technical requirements.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">User Responsibilities</h2>

                    <p className="mb-6">
                        Users are responsible for maintaining the confidentiality of their login credentials. Any activity performed through a registered account will be considered the responsibility of the account holder. Sharing login details or allowing unauthorized access may result in suspension or termination of the account.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">Service Availability Disclaimer</h2>

                    <p className="mb-6">
                        While we aim to provide uninterrupted access to our services, Yellow Calf does not guarantee continuous availability of the platform. Temporary interruptions may occur due to system maintenance, technical issues, internet connectivity problems, or unforeseen circumstances.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">Learning Outcomes Disclaimer</h2>

                    <p className="mb-6">
                        Yellow Calf provides digital tools and learning resources to support education. We do not guarantee specific academic results, grades, or performance improvements, as learning outcomes depend on individual effort, participation, and institutional implementation.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">Payments & Subscription Policy</h2>

                    <p className="mb-6">
                        Fees paid for subscriptions, courses, or services are subject to the terms agreed upon at the time of purchase. Prices may change without prior notice. Access to paid features is granted only after successful payment confirmation.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">Cancellation & Access Termination</h2>

                    <p className="mb-6">
                        Yellow Calf reserves the right to suspend or terminate user access in cases of policy violations, misuse of services, or unlawful activity. Users may lose access to services without prior notice if terms are breached.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">Refund Policy</h2>

                    <p className="mb-6">
                        Refunds, if applicable, are subject to the specific plan or service subscribed to and the institution's agreement with Yellow Calf. Once digital access to courses or services has been provided, refunds may not be applicable except in exceptional cases as determined by Yellow Calf.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">Intellectual Property Rights</h2>

                    <p className="mb-6">
                        All content available on the Yellow Calf platform—including videos, text, graphics, assessments, and software—is the intellectual property of Yellow Calf or its partners. Users are not permitted to copy, reproduce, distribute, or modify any content without prior written permission.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>

                    <p className="mb-6">
                        Yellow Calf shall not be held responsible for any direct or indirect loss, data damage, academic impact, or technical issues arising from the use of the platform, including device failure or internet-related disruptions.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">Customer & Conditions</h2>

                    <p className="mb-4">
                        Please read the below Terms and Conditions of our company in regard to your registration with us or using any of our Applications, Services or Products.
                    </p>

                    <ul className="list-disc ml-6 mb-6 space-y-2">
                        <li>Your use of our products/applications/services other than personal purposes is prohibited. It should be only for your personal and non-commercial purposes.</li>
                        <li>You are not allowed to copy, publish, distribute, perform, sell, license or any kind of malpractice with our product/services/application or content from our website.</li>
                        <li>You should not advertise, market or sell any of our services ,in any way that is unlawful, or harm to the company.</li>
                        <li>We always ensure that the most reliable and correct contents are posted in our website, though inadvertent errors may occur. Any types of feedback/suggestion from our users are most welcome, and we are open to consider those which will help the website to perform well.</li>
                        <li>We shall have no responsibility from any type of damage or loss caused to your devices/hardware/software including data loss or device functionality etc, resulting from the use of our product or services.</li>
                        <li>It is your responsibility to ensure the account details provided by you are true to your knowledge and belief.</li>
                        <li>You shall be responsible for maintaining the confidentiality of your account. You should be careful enough to logout from the device after the last session. If any type of malpractice towards your account is noticed by us, we will request to change your password.</li>
                        <li>Any violation by your side with respect to our Terms and conditions may result in immediate termination or suspension of your accounts. In these circumstances, the company may disclose your information to legal authorities , if required.</li>
                    </ul>

                    <h2 className="text-2xl font-semibold mb-4">Policy Updates</h2>

                    <p className="mb-6">
                        These Terms and Conditions may be updated or modified at any time. Continued use of the platform after changes indicates acceptance of the revised terms.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>

                    <p className="mb-2">
                        For any questions, concerns, or support related to the Yellow Calf platform, please contact us at:
                    </p>

                    <p className="mb-4">
                        🌐 Website: https://www.yellowcalf.com
                    </p>
                </div>
            </div>
        </>
    )
}