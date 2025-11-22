"use client";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/global/theme-toggle";
const Navbar = () => {
    return (
        <header className="absolute top-0 left-0 right-0 z-10 p-4 flex items-center justify-between relative">
            <aside className="flex items-center gap-2">
                <Image
                    src={"/assets/plura-logo.svg"}
                    width={40}
                    height={40}
                    alt="Plura Logo"
                />
                <span className="text-xl font-bold z-10">Plura.</span>
            </aside>

            <nav className="hidden md:block absolute left-[50%] top-[50%] transform translate-x-[-50%] translate-y-[-50%]">
                <ul className="flex items-center justify-center gap-8 ">
                    <li className="text-lg">
                        <Link href={"#"}>Home</Link>
                    </li>

                    <li className="text-lg">
                        <Link href={"#"}>About</Link>
                    </li>
                    <li className="text-lg">
                        <Link href={"#"}>Features</Link>
                    </li>
                    <li className="text-lg">
                        <Link href={"#"}>Pricing</Link>
                    </li>
                </ul>
            </nav>

            <aside className="flex items-center gap-2">
                <Link
                    href={"/agency/sign-in"}
                    className="bg-brand-100 text-white px-10 py-2 rounded hover:bg-brand-50"
                >
                    Sign In
                </Link>
                <UserButton />
                <ThemeToggle />
            </aside>
        </header>
    );
};

export default Navbar;
