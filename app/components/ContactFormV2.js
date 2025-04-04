"use client"; // Enable client component

import { useState } from "react";

export default function ContactFormV2() {
    const [formData, setFormData] = useState({
        user_name: "",
        user_mail: "",
        user_location: "NA",
        page_location: "/",
        user_mobile: "",
        user_subject: "",
        user_message: "",
        inquiry_through: "Yellow Calf Website",
        website_source: "yellowcalf.com",
        apikey: "7dac0fcac909b349",
    });

    const [loading, setLoading] = useState(false);
    const [responseMessage, setResponseMessage] = useState("");
    const [confirmationMessage, setConfirmationMessage] = useState("");

    // Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle Form Submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("https://phonebook.redbytes.in/api/create_email_inquiry/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setResponseMessage("Message sent successfully!");
                setFormData({
                    user_name: "",
                    user_mail: "",
                    user_mobile: "",
                    user_subject: "",
                    user_message: "",
                    user_location: "NA",
                    page_location: "/",
                    inquiry_through: "Yellow Calf Website",
                    website_source: "yellowcalf.com",
                    apikey: "7dac0fcac909b349",
                }); // Reset form
                setConfirmationMessage("Thank you for submitting the form. We will get in touch with you soon.");
            } else {
                setResponseMessage(data.error || "Failed to send message.");
            }
        } catch (error) {
            console.error("Error:", error);
            setResponseMessage("Something went wrong. Please try again later.");
        }

        setLoading(false);
    };

    return (
        <div>
            <h2 className="text-gray-900 text-2xl mb-5 font-medium title-font">Get in touch with Us</h2>
            {responseMessage && <p className="mb-4 text-green-600">{responseMessage}</p>}
            <form onSubmit={handleSubmit}>
                <div className="relative mb-4">
                    <label htmlFor="user_name" className="leading-7 text-sm text-gray-600">Name</label>
                    <input
                        type="text"
                        id="user_name"
                        name="user_name"
                        value={formData.user_name}
                        onChange={handleChange}
                        className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                        required
                    />
                </div>
                <div className="relative mb-4">
                    <label htmlFor="user_mail" className="leading-7 text-sm text-gray-600">Email</label>
                    <input
                        type="email"
                        id="user_mail"
                        name="user_mail"
                        value={formData.user_mail}
                        onChange={handleChange}
                        className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                        required
                    />
                </div>
                <div className="relative mb-4">
                    <label htmlFor="user_subject" className="leading-7 text-sm text-gray-600">Subject</label>
                    <input
                        type="text"
                        id="user_subject"
                        name="user_subject"
                        value={formData.user_subject}
                        onChange={handleChange}
                        className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                        required
                    />
                </div>
                <div className="relative mb-4">
                    <label htmlFor="user_mobile" className="leading-7 text-sm text-gray-600">Phone Number</label>
                    <input
                        type="text"
                        id="user_mobile"
                        name="user_mobile"
                        value={formData.user_mobile}
                        onChange={handleChange}
                        className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                        required
                    />
                </div>
                <div className="relative mb-4">
                    <label htmlFor="user_message" className="leading-7 text-sm text-gray-600">Message</label>
                    <textarea
                        id="user_message"
                        name="user_message"
                        value={formData.user_message}
                        onChange={handleChange}
                        className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 h-32 text-base outline-none text-gray-700 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out"
                        required
                    ></textarea>
                </div>
                <button
                    type="submit"
                    className="text-white bg-primary border-0 py-2 px-6 focus:outline-none hover:bg-orange-600 rounded-full text-lg"
                    disabled={loading}
                >
                    {loading ? "Sending..." : "Submit"}
                </button>
            </form>
            {confirmationMessage && <div className="mt-4 text-green-600">{confirmationMessage}</div>}
        </div>
    );
}