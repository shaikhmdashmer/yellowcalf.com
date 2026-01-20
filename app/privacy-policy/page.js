import Link from "next/link";
import "../css/otherinnerpages.css";

export const metadata = {
   title: "Privacy Policy | YellowCalf | Empowering Education Through Innovative Technology",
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
      title: "Privacy Policy | YellowCalf | Empowering Education Through Innovative Technology",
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

export default async function PrivacyPolicy() {
   return (
      <>
         <div className="relative isolate bg-white pb-[60px] pt-[120px] lg:pt-[180px] overflow-hidden shadow-[0px_0px_150px_rgba(0,0,0,0.1)] z-[1]">
            <div className="w-full mx-auto max-w-7xl px-6 lg:px-8 pt-4">
               <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

               <p className="mb-4">
                  We respect you for trusting us. In order to honor that, we enable special steps to safeguard your information.
               </p>

               <p className="mb-4">
                  YellowCalf is one of the emerging edtech companies incorporated in India for enhancing digital learning and for imparting solutions for education institutions to run smoothly.
               </p>

               <p className="mb-4">
                  This privacy policy relates to your use of YellowCalf mobile and web applications including YellowCalf Parent App, Student App, Teacher App, Transport Manager App, Driver Console, Attendant App, POS App and all other associated services managed by us.
               </p>

               <p className="mb-4">
                  Kindly read this privacy policy carefully before using our services, website, applications etc. Your registration with us on our website, applications or product through tables, SD cards or other storage devices, tables, smart phones etc, shall denote your acceptance of our privacy policies and your agreement to be legally bound by the same.
               </p>

               <p className="mb-6">
                  If you disagree with our T&C or with privacy policy, do not use the Applications, website or avail any of our services.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Use of provided Information</h2>

               <p className="mb-4">
                  The Website/Applications/Services/Products get the details you provide when you Register for our products or services.
               </p>

               <p className="mb-4">
                  The details such as (a) your name, age, address, email address, ward's basic details, location, phone number (b) transaction details-when you make purchases from us (c) details provided when you call for assistance (d) data you enter at the time of participating in any tests or discussions with us. The above collected information can be classified as "Personal Information", "Sensitive Information", and "Associated Information", all these data can be collectively referred to as 'Information' in this policy.
               </p>

               <p className="mb-4">
                  In case of any needs, we may use the provided information to contact you from time to time to make you aware of our important announcements, marketing promotions, offers etc.
               </p>

               <p className="mb-6">
                  We will not take steps to differentiate between who is using the device to access the Application, services, products etc, as long as the credentials match with yours. In order to make the best use of our services, it is essential for you to login using your credentials and never share your credentials with others.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Automatically Collected Information</h2>

               <p className="mb-6">
                  Besides, the Products/Services or Applications may collect some of your details automatically, including the type of device used, unique ID of your device, IP address, device's operating system, mobile browser you use, and also the Information regarding the way you use our services. Also, as every other application we also collect the relevant information as per permissions enabled.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Use of your Personal Information</h2>

               <p className="mb-4">
                  We make use of the collected information to conduct research, administer Applications/Services, to gather demographic information etc.
               </p>

               <p className="mb-4">
                  We will share your information with third parties only in the way given below. However, any information shared with any third parties will not disclose any information such as Personally Identifiable Information.
               </p>

               <p className="mb-4">
                  We will not trade, sell or rent your information to any third parties.
               </p>

               <p className="mb-2">
                  We may disclose the following:
               </p>

               <ul className="list-disc ml-6 mb-6">
                  <li>With third parties in order to personalize the application/services for better user experience</li>
                  <li>As required by law or any legal process</li>
                  <li>When we believe in good faith that disclosure in necessary to protect your safety and our own.</li>
                  <li>To enforce applicable Terms of Use</li>
               </ul>

               <h2 className="text-2xl font-semibold mb-4">Access to your Personal Information</h2>

               <p className="mb-6">
                  We will provide ways for you to enter your details and also check and make changes if needed. If you wish to edit or update your details, we provide you ways to access and change whenever required. We ensure that security measures are taken to protect your passwords from disclosing or any kind of theft.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Cookies</h2>

               <p className="mb-4">
                  We send cookies (small files having a string of characters) to your device, to identify your browser. These cookies help to track your preferences, make faster login etc.
               </p>

               <p className="mb-6">
                  You can also disable cookies, but some of our functions may not work properly if you disable cookies in your browser.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Alerts</h2>

               <p className="mb-6">
                  We may keep you informed of our new offerings or services or any kind of information which is beneficial to you via text, call or email.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Public Forums</h2>

               <p className="mb-6">
                  Be careful before engaging in discussion forums, comments, messages, or sharing any sort of information, that it will be in the public domain and will be visible for everyone. All such sharing of information is done at your own risk and we are not responsible in this.So please keep this in mind before disclosing any kind of personal information to the public.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Customer</h2>

               <p className="mb-6">
                  We take all the necessary steps including physical, electronic and procedural safeguards to protect the information collected from you. We are concerned about your personal details from undergoing security breaches and we will do the best from our side to safeguard all information.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Customer Information</h2>

               <p className="mb-6">
                  Whenever you access our Website, our servers may automatically record details like IP address, browser language, browser type, the date and time of access etc.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Customer communications</h2>

               <p className="mb-6">
                  If you send an email or other communication to us, we may retain these data to process your requests, queries, and to improve our services.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Customer to this Statement</h2>

               <p className="mb-6">
                  You are advised to regularly check for any changes in our Privacy policies, as we may be forced to make certain changes (if any) as required. So try to stay updated with this.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Customer Consent</h2>

               <p className="mb-6">
                  By registering with us, you are willingly expressing your consent to our collection , storing, disclosing and processing of your information as required.
               </p>

               <h2 className="text-2xl font-semibold mb-4">Customer information</h2>

               <ul className="list-disc ml-6 mb-6">
                  <li>First Name</li>
                  <li>Last Name</li>
                  <li>Email Id</li>
                  <li>Mobile Number</li>
                  <li>City</li>
               </ul>

               <h2 className="text-2xl font-semibold mb-4">Customer & Conditions</h2>

               <p className="mb-4">
                  Please read the below Terms and Privacy policy of our company in regard to your registration with us or using any of our Applications, Services or Products.
               </p>

               <ul className="list-disc ml-6 mb-6">
                  <li className="mb-4">
                     Your use of our products/applications/services other than personal purposes is prohibited. It should be only for your personal and non-commercial purposes.
                  </li>

                  <li className="mb-4">
                     You are not allowed to copy, publish, distribute, perform, sell, license or any kind of malpractice with our product/services/application or content from our website.
                  </li>

                  <li className="mb-4">
                     You should not advertise, market or sell any of our services ,in any way that is unlawful, or harm to the company.
                  </li>

                  <li className="mb-4">
                     We always ensure that the most reliable and correct contents are posted in our website, though inadvertent errors may occur. Any types of feedback/suggestion from our users are most welcome, and we are open to consider those which will help the website to perform well.
                  </li>

                  <li className="mb-4">
                     We shall have no responsibility from any type of damage or loss caused to your devices/hardware/software including data loss or device functionality etc, resulting from the use of our product or services.
                  </li>

                  <li className="mb-4">
                     It is your responsibility to ensure the account details provided by you are true to your knowledge and belief.
                  </li>

                  <li className="mb-4">
                     You shall be responsible for maintaining the confidentiality of your account. You should be careful enough to logout from the device after the last session. If any type of malpractice towards your account is noticed by us, we will request to change your password.
                  </li>

                  <li className="mb-6">
                     Any violation by your side with respect to our Terms and conditions may result in immediate termination or suspension of your accounts. In these circumstances, the company may disclose your information to legal authority , if required.
                  </li>
               </ul>

               <h2 className="text-2xl font-semibold mb-4">Customer Care</h2>

               <p className="mb-4">
                  We make the best endeavors to provide you to have an awesome experience with us. If you face any issues, feel free to contact us at www.yellowcalf.com . Our team is always passionate to serve you the best!
               </p>
            </div>
         </div>
      </>
   )
}