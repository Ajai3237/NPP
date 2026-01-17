"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Pause } from "lucide-react";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const logos = [
    "/Asset/Logos/1.png",
    "/Asset/Logos/2.png",
    "/Asset/Logos/3.png",
    "/Asset/Logos/4.png",
    "/Asset/Logos/5.png",
    "/Asset/Logos/6.png",
    "/Asset/Logos/7.png",
    "/Asset/Logos/8.png",

];

const works = [
    "/Asset/video-1.png",
    "/Asset/video-2.png",
    "/Asset/video-3.png",
    "/Asset/video-4.png",
    "/Asset/video-5.png",
    "/Asset/video-6.png",
    "/Asset/video-7.png",
    "/Asset/video-8 (1).png",
    "/Asset/video-1.png",
    "/Asset/video-10.png",
    "/Asset/video-11.png",
    "/Asset/video-12.png",
];

const stats = [
    { value: "500+", label: "Total Clients" },
    { value: "15000+", label: "Total Projects" },
    { value: "30+", label: "Available Editors" },
    { value: "$120", label: "Average Project Price" },
];


const reviewVideos = [
    {
        name: "Connor D.",
        role: "Founder at Dever Creative Media",
        video: "/Asset/0_Woman_Portrait_720x1280.mp4",
    },
    {
        name: "Michael C.",
        role: "Owner of Cerious Productions",
        video: "/Asset/0_Vertical_Video_Presenter_720x1280.mp4",
    },
    {
        name: "Nate H.",
        role: "Cannabis Content Creation Specialist",
        video: "/Asset/0_Woman_Blonde_Hair_720x1280.mp4",
    },
];


const faqs = [
    {
        question: "What Exactly Is Northern Post Production?",
        answer:
            "Northern Post Production is your on-demand video powerhouse. We’ve built a global network of world-class editors—only the top 1–2% pass our rigorous vetting—so you always get premium quality. Our custom online platform keeps every project on track, accelerates revisions with specialized tools, and lets all our editors collaborate in real time.",
    },
    {
        question:
            "Do You Need To Produce 10 Videos At Once For Different Clients—With Zero Delay?",
        answer:
            "We’ve got you covered. Thanks to our elite editing squad and streamlined project-management system, you can queue up dozens of videos simultaneously without missing a beat. Assign tasks, track progress, and request tweaks—all in one place—so your deadlines stay locked in.",
    },
    {
        question: "What If I’m Not Happy With My Video?",
        answer:
            "Your vision is our mission. After 1–3 rounds of revisions, if your editor still isn’t hitting the mark, we’ll reassign your project to another top-tier pro—and issue a full refund if you’d prefer. No hassle, no hard feelings.",
    },
    {
        question: "Do I Need Any Editing Skills To Use This?",
        answer:
            "Absolutely not. You’re the director—just tell us what you want, and we’ll make it happen. Clear direction is the only requirement",
    },
    {
        question: "How Fast Will I Get My Videos ?",
        answer:
            "Standard turnaround is 3–7 days. If a project is especially large or encounters unexpected hurdles, we’ll communicate any timeline adjustments immediately.",
    },
    {
        question: "Can I Give Feedback During Editing?",
        answer: {
            intro: "Yes! You get:",
            points: [
                "Direct chat with your editor",
                "A dedicated review page with time-stamped comments",
                "Support from our internal review team for extra polish",
            ],
        },
    },
    {
        question: "What If I Don’t Like My Editor?",
        answer: {
            intro:
                "After 1–3 revisions, if there’s no creative sync, we’ll switch editors and refund you if desired. You can also:",
            points: [
                "Blacklist any editor you don’t gel with (they’ll never be assigned again)",
                "Favorite editors you love, so they’re first in line for future work",
            ],
        },
    },

    {
        question: "Are Stock Footage And Music Licenses Included?",
        answer:
            "Yes. We partner with leading providers and can supply all license files for footage and music on demand—so you’re always covered.",
    },
    {
        question: "How Do I Send My Footage?",
        answer:
            "We prefer using Google Drive or Dropbox, as they offer consistent bandwidth worldwide. This ensures our editors can download footage quickly and without issues. Please avoid using WeTransfer, OneDrive, or home NAS storage, as they may cause download problems and delays based on our experience.If the footage is over 100GB and 4K or higher, please provide proxies to speed up turnaround time.",
    },
    {
        question: "What Types Of Videos Can You Edit?",
        answer:
            "Pretty much anything: music videos, real-estate tours, commercials, social ads, short-form content, interviews, weddings, sports highlights, documentaries… if it’s video, we’ve got you.",
    },
    {
        question:
            "Is This More Cost-Effective Than Hiring An In-House Editor?",
        answer:
            "Definitely. Instead of a full-time salary, you pay only for what you need—when you need it. You get top-tier talent on demand, with the flexibility to scale up or down. That’s efficiency at its coolest.",
    },
];
// Our Process 
const videos = [
    "/Asset/0_Vertical_Video_Vertical_Screen_720x1280.mp4",
    "/Asset/0_Video_Editing_720x1280.mp4",
    "/Asset/0_Video_Editing_Post_production_720x1280.mp4",
];

export default function HomeHero() {
    const [openIndex, setOpenIndex] = useState(0);

    //  Our Process 3 video

    const videoRefs = useRef([]);
    const [playingIndex, setPlayingIndex] = useState(null);

    const togglePlay = async (index) => {
        const video = videoRefs.current[index];
        if (!video) return;

        // Pause currently playing video (if different)
        if (playingIndex !== null && playingIndex !== index) {
            videoRefs.current[playingIndex]?.pause();
        }

        if (video.paused) {
            await video.play();
            setPlayingIndex(index);
        } else {
            video.pause();
            setPlayingIndex(null);
        }
    };

    // 12 video

    const mediaVideoRefs = useRef([]);
    const [activeVideoIndex, setActiveVideoIndex] = useState(null);

    const toggleVideoPlayback = (index) => {
        const currentVideo = mediaVideoRefs.current[index];
        if (!currentVideo) return;

        // Pause previously playing video
        if (activeVideoIndex !== null && activeVideoIndex !== index) {
            mediaVideoRefs.current[activeVideoIndex]?.pause();
        }

        if (currentVideo.paused) {
            currentVideo.play();
            setActiveVideoIndex(index);
        } else {
            currentVideo.pause();
            setActiveVideoIndex(null);
        }
    };

    const mediaVideos = [
        "/Asset/0_Mouse_Hands_1280x720.mp4",
        "/Asset/5251134_Editing_Video_1280x720.mp4",
        "/Asset/6881966_Cinematographer_Laptop_1280x720.mp4",


    ];

    // last 3 video
    const reviewVideoRefs = useRef([]);
    const [playingReviewIndex, setPlayingReviewIndex] = useState(null);

    // renamed handler
    const handleReviewToggle = (idx) => {
        const currentVideo = reviewVideoRefs.current[idx];
        if (!currentVideo) return;

        // pause previously playing video
        if (playingReviewIndex !== null && playingReviewIndex !== idx) {
            reviewVideoRefs.current[playingReviewIndex]?.pause();
        }

        if (currentVideo.paused) {
            currentVideo.play();
            setPlayingReviewIndex(idx);
        } else {
            currentVideo.pause();
            setPlayingReviewIndex(null);
        }
    };

    return (
        <>
            <section id="home" className="bg-white">
                <div className="mx-auto max-w-[1200px] px-6 py-14">
                    <div className="grid items-center gap-16 lg:grid-cols-2">

                        {/* LEFT */}
                        <div>
                            <p className="mb-6 text-[15px] font-medium text-[#b20328]">
                                Shoot More. Edit Less.
                            </p>

                            <h1 className="text-[24px] font-bold leading-[1.15] text-black sm:text-[48px] lg:text-[28px]">
                                Scale Your Video Agency
                                <br />
                                With Quality Editing.
                                <br />
                                <span className="text-[#b20328]">$20/hr on Demand.</span>
                            </h1>

                            <p className="mt-6 max-w-[520px] text-[16px] leading-relaxed text-gray-600">
                                Send your footage, and we’ll handle the editing — fast, branded,
                                and ready to post. Stop wasting hours in Premiere. Start scaling
                                smarter.
                            </p>

                            {/* CTA + Social Proof */}
                            {/* CTA */}
                            <div className="mt-10">
                                <Link
                                    href="/qualificationPage"
                                    className="inline-flex h-[52px] items-center justify-center rounded-lg bg-[#b20328] px-8 text-[15px] font-semibold text-white hover:bg-reed-700 transition"
                                >
                                    Get Started
                                </Link>

                                {/* creators taking their time back! */}
                                <div className="mt-6 flex items-center gap-3 text-[14px] text-gray-600">
                                    <div className="flex -space-x-2">
                                        {["/Asset/People.png"].map((src, i) => (
                                            <Image
                                                key={i}
                                                src={src}
                                                alt="creator"
                                                width={40}
                                                height={40}
                                                className="rounded-full border border-white"
                                            />
                                        ))}
                                    </div>
                                    <span>
                                        <strong className="font-semibold">2,000+</strong> creators
                                        taking their time back!
                                    </span>
                                </div>
                            </div>

                        </div>

                        {/* RIGHT */}
                        <div className="relative">
                            <div className="relative overflow-hidden rounded-2xl bg-gray-100 shadow-xl">

                                {/* VIDEO */}
                                {/* <video
                                    src="/Asset/creation.mp4"   // put video inside /public/video/
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    poster="/video-thumbnail.jpg"   // optional fallback image
                                    className="h-full w-full object-cover"
                                /> */}

                                <img
                                    src="/Asset/2501.jpg"   // or .png / .webp
                                    alt="Background"
                                    className="h-full w-full object-cover"
                                />


                                {/* Play Button */}
                                {/* <button className="absolute inset-0 flex items-center justify-center">
                                    <span className="flex h-[70px] w-[70px] items-center justify-center rounded-full bg-white/80 backdrop-blur-md transition hover:scale-105">
                                        <Play size={28} className="ml-1 text-black" />
                                    </span>
                                </button> */}

                                {/* Bottom Label */}
                                {/* <div className="absolute bottom-0 w-full bg-black/45 py-3 text-center text-[14px] font-medium text-white">
                                    How It Works
                                </div> */}

                            </div>

                        </div>

                    </div>
                </div>
            </section>

            {/* slider  */}
            <section className="bg-white">
                <div className="mx-auto max-w-[1200px] px-6 py-16">

                    <div className="grid items-center gap-10 md:grid-cols-[220px_1fr]">

                        {/* LEFT TEXT */}
                        <div className="text-[16px] font-medium text-gray-700">
                            Backed By

                            Leaders Of
                        </div>

                        {/* SLIDER */}
                        <div className="relative overflow-hidden">
                            <div className="flex w-max animate-logo-slide items-center gap-16">
                                {[...logos, ...logos].map((logo, index) => (
                                    <div
                                        key={index}
                                        className="flex h-[70px] w-[165px] items-center justify-center"
                                    >
                                        <Image
                                            src={logo}
                                            alt="brand logo"
                                            width={140}
                                            height={48}
                                            className="max-h-full max-w-full object-contain opacity-70 grayscale"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>


                    </div>
                </div>
            </section>


            <section id="about" className="bg-white">
                <div className="mx-auto max-w-[1200px] px-6 pt-15 pb-6">


                    {/* HEADER */}
                    <div className="mb-16 text-center">
                        <p className="mb-4 text-sm font-medium text-[#b20328]">
                            Our Process
                        </p>

                        <h2 className="text-3xl font-extrabold text-black sm:text-4xl">
                            How Northern Post Production Creation Works.
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600">
                            In just three simple steps, we transform your raw footage into a final
                            cut that’s polished, on-brand, and ready to scale your business.
                        </p>
                    </div>

                    {/* STEPS */}
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {videos.map((src, index) => (
                            <div
                                key={index}
                                className="relative overflow-hidden rounded-2xl bg-black"
                            >
                                {/* VIDEO */}
                                <video
                                    ref={(el) => (videoRefs.current[index] = el)}
                                    className="w-full h-full object-cover"
                                    preload="metadata"
                                >
                                    <source src={src} type="video/mp4" />
                                </video>

                                {/* PLAY / PAUSE BUTTON */}
                                <button
                                    onClick={() => togglePlay(index)}
                                    className="absolute inset-0 flex items-center justify-center bg-black/30"
                                >
                                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 hover:scale-105 transition">
                                        {playingIndex === index ? (
                                            <Pause size={22} className="text-black" />
                                        ) : (
                                            <Play size={22} className="ml-1 text-black" />
                                        )}
                                    </span>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="works" className="bg-white">
                <div className="mx-auto max-w-[1200px] px-6 pt-6 pb-20">


                    <div className="rounded-2xl bg-gray-100 px-8 py-10 sm:px-12">
                        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                            {/* LEFT CONTENT */}
                            <div className="max-w-3xl">
                                <h3 className="text-xl font-bold text-black sm:text-2xl">
                                    End Editing Bottlenecks Forever
                                </h3>

                                <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                                    Northern Post Production Creation lets you scale up or down—daily or weekly—as
                                    needed, without the overhead or time wasted vetting new editors.
                                    Start your journey by booking a call today.
                                </p>
                            </div>

                            {/* CTA BUTTON */}
                            <div>
                                <Link
                                    href="/qualificationPage"
                                    className="inline-flex h-[48px] items-center justify-center rounded-lg bg-[#b20328] px-8 text-sm font-semibold text-white hover:bg-red-700 transition"
                                >
                                    Get Started
                                </Link>
                            </div>

                        </div>
                    </div>

                </div>
            </section>

            <section className="bg-gradient-to-b from-[#0f1012] to-[#16171a]">
                <div className="mx-auto max-w-[1200px] px-4 py-15">

                    {/* HEADER */}
                    <div className="mb-20 text-center">
                        <p className="mb-4 text-sm font-medium text-[#b20328]">
                            Our Work
                        </p>

                        <h2 className="mx-auto max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-4xl">
                            Trusted By 500+ Creators And Agencies
                            <br />
                            Across Every Industry.
                        </h2>
                    </div>

                    {/* IMAGE GRID */}
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {mediaVideos.map((videoSrc, i) => (
                            <div
                                key={i}
                                onClick={() => toggleVideoPlayback(i)}
                                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-black
                 h-48 sm:h-56 lg:h-64"
                            >
                                {/* Video */}
                                <video
                                    ref={(el) => (mediaVideoRefs.current[i] = el)}
                                    src={videoSrc}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    muted
                                    loop
                                    playsInline
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/30 transition group-hover:bg-black/10" />

                                {/* Play Icon */}
                                {/* Play / Pause Icon */}
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 
                   transition hover:scale-105 pointer-events-auto">
                                        {activeVideoIndex === i ? (
                                            <Pause size={22} className="text-black" />
                                        ) : (
                                            <Play size={22} className="ml-1 text-black" />
                                        )}
                                    </span>
                                </div>

                            </div>
                        ))}
                    </div>


                    {/* STATS */}
                    <div className="mt-24 grid gap-12 text-center sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat, i) => (
                            <div key={i}>
                                <div className="text-4xl font-bold text-white">
                                    {stat.value}
                                </div>
                                <p className="mt-2 text-sm text-gray-400">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>


            <section id="review" className="bg-white">
                <div className="mx-auto max-w-[1200px] px-6 py-15">

                    {/* HEADER */}
                    <div className="mb-16 text-center">
                        <p className="mb-4 text-sm font-medium text-[#b20328]">
                            What Our Clients Say
                        </p>

                        <h2 className="text-3xl font-bold text-black sm:text-4xl">
                            Why Teams Trust Northern Post Production.
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600">
                            From creators to agencies, our clients count on Northern Post Production Creation to
                            deliver fast, polished videos that drive results — without the
                            editing headaches.
                        </p>
                    </div>

                    {/* VIDEO GRID */}
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {reviewVideos.map((item, idx) => (
                            <div
                                key={idx}
                                onClick={() => handleReviewToggle(idx)}
                                className="group relative h-80 sm:h-96 lg:h-[28rem] cursor-pointer overflow-hidden rounded-2xl bg-black shadow-lg"
                            >
                                {/* Video */}
                                <video
                                    ref={(el) => (reviewVideoRefs.current[idx] = el)}
                                    src={item.video}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    muted
                                    playsInline
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />

                                {/* Play / Pause Button */}
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 
                             transition group-hover:scale-105 pointer-events-auto">
                                        {playingReviewIndex === idx ? (
                                            <Pause size={26} className="text-black" />
                                        ) : (
                                            <Play size={26} className="ml-1 text-black" />
                                        )}
                                    </span>
                                </div>

                                {/* Footer */}
                                <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/70 to-transparent p-6">
                                    <h4 className="text-lg font-semibold text-white">
                                        {item.name}
                                    </h4>
                                    <p className="text-sm text-gray-200">
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>


                </div>
            </section>

            <section className="bg-white">
                <div className="mx-auto max-w-[1200px] px-6 py-24">

                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1012] via-[#151619] to-[#0b0c0f] px-10 py-16 sm:px-14">

                        {/* subtle dotted texture */}
                        <div className="pointer-events-none absolute inset-0 opacity-[0.08]"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                                backgroundSize: "18px 18px",
                            }}
                        />

                        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">

                            {/* LEFT */}
                            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-4xl">
                                Ready To Scale Without
                                <br />
                                Slowing Down?
                            </h2>

                            {/* RIGHT */}
                            <div className="flex max-w-lg flex-col">
                                <p className="text-base leading-relaxed text-gray-300">
                                    Schedule a call now to get onboarded, or directly submit your footage
                                    and start delivering polished videos without the hassle.
                                </p>

                                <Link
                                    href="/qualificationPage"
                                    className="mt-8 inline-flex h-[50px] w-fit items-center justify-center rounded-lg bg-[#b20328] px-8 text-sm font-semibold text-white hover:bg-red-700 transition"
                                >
                                    Get Started
                                </Link>
                            </div>

                        </div>

                    </div>

                </div>
            </section>


            <section id="faq" className="bg-white">
                <div className="mx-auto max-w-[900px] px-6 py-15">

                    {/* HEADER */}
                    <div className="mb-20 text-center">
                        <p className="mb-4 text-sm font-medium text-[#b20328]">
                            FAQs
                        </p>

                        <h2 className="text-3xl font-bold text-black sm:text-4xl">
                            You Asked. We Answered.
                        </h2>
                    </div>

                    {/* FAQ LIST */}
                    <div className="space-y-4">
                        {faqs.map((faq, index) => {
                            const isOpen = openIndex === index;

                            return (
                                <div
                                    key={index}
                                    className="rounded-xl border border-gray-200 bg-gray-50 px-6 py-5"
                                >
                                    {/* QUESTION */}
                                    <button
                                        onClick={() =>
                                            setOpenIndex(isOpen ? -1 : index)
                                        }
                                        className="flex w-full items-center justify-between text-left"
                                    >
                                        <span className="text-base font-semibold text-black">
                                            {faq.question}
                                        </span>

                                        <ChevronDown
                                            className={`h-5 w-5 text-gray-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>

                                    {/* ANSWER */}
                                    <div
                                        className={`overflow-hidden transition-all duration-300 ease-out ${isOpen
                                            ? "max-h-96 opacity-100 translate-y-0"
                                            : "max-h-0 opacity-0 -translate-y-1"
                                            }`}
                                    >
                                        <div className="mt-4 text-sm leading-relaxed text-gray-600">
                                            {typeof faq.answer === "string" ? (
                                                <p>{faq.answer}</p>
                                            ) : (
                                                <>
                                                    <p className="mb-2">{faq.answer.intro}</p>
                                                    <ul className="list-disc space-y-2 pl-5">
                                                        {faq.answer.points.map((point, i) => (
                                                            <li key={i}>{point}</li>
                                                        ))}
                                                    </ul>
                                                </>
                                            )}
                                        </div>
                                    </div>


                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>
        </>

    );
}
