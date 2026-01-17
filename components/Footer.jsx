"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Youtube, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Mail, Phone, MapPin } from "lucide-react";


export default function Footer() {
    return (
        <footer id="contact" className="bg-white border-t border-gray-200">
            <div className="mx-auto max-w-[1200px] px-6 py-14">

                {/* TOP SECTION */}
                <div className="grid grid-cols-1 gap-10 md:grid-cols-4">

                    {/* LOGO */}
                    <div className="flex flex-col gap-4">
                        <Image
                            src="/Asset/NPP 2.png"
                            alt="Jumper Media"
                            width={165}
                            height={165}
                        />

                        <div className="flex flex-col gap-3 text-sm text-gray-600">
                            <a
                                href="mailto:shane@northernpostproductions.com"
                                className="flex items-center gap-2 hover:text-primary transition"
                            >
                                <Mail size={16} />
                                shane@northernpostproductions.com
                            </a>

                            <a
                                href="tel:+15878166553"
                                className="flex items-center gap-2 hover:text-primary transition"
                            >
                                <Phone size={16} />
                                +1 587 816 6553
                            </a>

                            {/* Address */}
                            <a
                                href="https://maps.google.com/?q=Calgary,+AB,+Canada"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start gap-2 hover:text-primary transition"
                            >
                                <MapPin size={16} className="mt-0.5" />
                                <span>
                                    5125 Riverbend Road,
                                    Edmonton,<br />
                                    Alberta, Canada, T6H 5K5
                                </span>
                            </a>
                        </div>

                    </div>


                    {/* SOLUTIONS */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-semibold tracking-wide">SOLUTIONS</h4>

                        <ul className="flex flex-col gap-2">
                            <li>
                                <Link href="#" className="hover:text-primary transition">
                                    Motion Graphics
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary transition">
                                    2D/3D Animation
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary transition">
                                    Video Testimonial Packages
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary transition">
                                    Pre-Production
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary transition">
                                    Post Production
                                </Link>
                            </li>
                        </ul>
                    </div>


                    {/* COMPANY */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-semibold tracking-wide">
                            SITE MAP
                        </h4>

                        <ul className="flex flex-col gap-2">
                            <li>
                                <Link href="/#Home" className="hover:text-primary transition">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/#about" className="hover:text-primary transition">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/#works" className="hover:text-primary transition">
                                    Works
                                </Link>
                            </li>
                            <li>
                                <Link href="/#review" className="hover:text-primary transition">
                                    Review
                                </Link>
                            </li>
                            <li>
                                <Link href="/#faq" className="hover:text-primary transition">
                                    Faq
                                </Link>
                            </li>
                            <li>
                                <Link href="/#contact" className="hover:text-primary transition">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>


                    {/* NEWSLETTER */}
                    <div>
                        <h4 className="text-sm font-semibold tracking-wide">SUBSCRIBE TO NEWSLETTER</h4>
                        <div className="mt-4 flex">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full rounded-l-md border border-gray-300 px-4 py-2 text-sm focus:outline-none"
                            />
                            <button className="rounded-r-md bg-[#b20328] px-4 text-white hover:bg-red-700 transition">
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* DIVIDER */}
                <div className="my-10 border-t border-gray-200" />

                {/* BOTTOM SECTION */}
                <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

                    {/* LEGAL */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <Link href="/terms" className="hover:text-red-600">
                            Terms & Conditions
                        </Link>
                        <Link href="/privacy" className="hover:text-red-600">
                            Privacy Policy
                        </Link>
                        <span>© 2026 Northern Post Production</span>
                    </div>



                    {/* SOCIAL ICONS */}
                    <div className="flex items-center gap-4">
                        <Link
                            href="https://www.linkedin.com/company/northern-post-productions/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 hover:bg-red-600 transition"
                        >
                            <Linkedin className="h-5 w-5 text-gray-700 hover:text-white" />
                        </Link>

                        {/* <Link
                            href="#"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 hover:bg-blue-600 transition"
                        >
                            <Facebook className="h-5 w-5 text-gray-700 hover:text-white" />
                        </Link> */}

                        {/* <Link
                            href="#"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 hover:bg-sky-500 transition"
                        >
                            <Twitter className="h-5 w-5 text-gray-700 hover:text-white" />
                        </Link> */}

                        <Link
                            href="https://www.instagram.com/northernpostproductions"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 hover:bg-pink-600 transition"
                        >
                            <Instagram className="h-5 w-5 text-gray-700 hover:text-white" />
                        </Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}
