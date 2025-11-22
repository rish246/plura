import React from "react";
import Navbar from "@/components/site/navbar";

const SiteLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <main>
            <Navbar />
            {children}
        </main>
    );
};

export default SiteLayout;
