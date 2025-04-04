"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import NProgress from "nprogress";
import "nprogress/nprogress.css"; // Ensure this is correctly imported

const LoaderEffect = ({ children }) => {
    const pathname = usePathname();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Start the progress bar on route change
        NProgress.start();
        setLoading(true);

        const timer = setTimeout(() => {
            NProgress.done();
            setLoading(false);
        }, 500); // Smooth transition

        return () => clearTimeout(timer);
    }, [pathname]); // Runs whenever the route changes

    return <>{children}</>;
};

export default LoaderEffect;