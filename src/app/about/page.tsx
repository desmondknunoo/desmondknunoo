import { researchProfiles } from '@/lib/research-profiles'
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { Footer } from "@/components/footer";
import { CollapsibleSection } from "@/components/collapsible-section";
import { PortfolioHeader } from "@/components/portfolio-header";
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
    title: 'About',
    description: "Experience, education and certifications of Desmond Kwame Nunoo: Senior Software Engineer at Innova Labs Ghana and Emerging Technologies Centre Coordinator at Lancaster University Ghana.",
    path: '/about', type: 'profile',
})

const experience = [
    {
        role: "Senior Software Engineer",
        organization: "Innova Labs Ghana",
        type: "Contract",
        dates: "Jan 2026 – Present",
        location: "Accra, Ghana",
        details: [
            "Co-developed an enterprise React application that streamlined complex corporate workflows.",
            "Developed a cross-platform Google Scratch visual block coding project for local microcontrollers, helping children program locally manufactured robotics kits.",
        ],
    },
    {
        role: "Emerging Technologies Centre Coordinator",
        organization: "Lancaster University Ghana",
        type: "Full-time",
        dates: "Dec 2024 – Present",
        location: "Accra, Ghana · On-site",
        details: [
            "Collaborate with students and faculty on research initiatives, competitions, and practical projects, including robotics and AI.",
            "Support funding and partnerships for lab projects and conduct training on lab equipment use and safety.",
            "Oversee lab safety, records, equipment, inventory, policies, and day-to-day operations.",
            "Prepare operational reports and support Open Days, demonstrations, workshops, and lab marketing.",
        ],
    },
    {
        role: "Robotics Facilitator",
        organization: "THE STEMR TECH LABS",
        type: "Part-time",
        dates: "Aug 2022 – Present",
        location: "Adenta, Ghana · On-site",
        details: [
            "Facilitate robotics projects using microcontrollers, circuits, sensors, and actuators.",
            "Teach Scratch, PictoBlox, web design, AI and IoT introductions, basic electronics, and C++ to teens from public schools in Accra.",
            "Prepared a team that won first place in the Stars League category at the 2024 Ghana Robotics Competition. The team built HoleyBot with Raspberry Pi Pico and programmed with PicoBricks, XPLORE by Firefly, and MicroPython.",
        ],
    },
    {
        role: "Lead Coordinator",
        organization: "Infinity STEM & The Infinity STEM Foundation",
        type: "Seasonal",
        dates: "Nov 2025 – Present",
        location: "Accra, Ghana",
        details: [
            "Train STEM facilitators, organize robotics competitions, and deliver STEM education to children in schools.",
            "Coordinate STEM training collaborations with NGOs.",
        ],
    },
    {
        role: "Chief Executive Officer",
        organization: "Achendo",
        type: "Founder",
        dates: "Jun 2024 – Present",
        location: "Accra, Ghana · Remote",
        details: [
            "Lead design and production consultants and direct the creative team.",
            "Advise on 3D product design, software solutions, and data-driven digital products.",
            "Help businesses scale through software and brand visibility campaigns.",
        ],
    },
    {
        role: "Program Coordinator",
        organization: "The Juste Foundation",
        type: "Part-time",
        dates: "Nov 2025 – Mar 2026",
        location: "Accra, Ghana",
        details: [
            "Facilitated and coordinated training sessions for students in Sensel School, Taifa.",
            "Bridged communication and collaboration between facilitators, The Juste Foundation, and Sensel School.",
        ],
    },
    {
        role: "Volunteer",
        organization: "DataKirk",
        type: "Seasonal",
        dates: "Mar 2023 – Feb 2026",
        location: "Remote",
        details: ["Helped facilitate and navigate projects."],
    },
    {
        role: "Web Development Volunteer",
        organization: "DataKirk",
        type: "Part-time",
        dates: "Mar 2023 – May 2023",
        location: "Remote",
        details: [
            "Redesigned and implemented custom WordPress designs for the DataKirk website, reducing load time by about half through image compression and removal of unused assets and plugins.",
        ],
    },
    {
        role: "AI Mentor",
        organization: "Teens In AI",
        type: "Seasonal",
        dates: "Feb 2024 – Jan 2026",
        location: "Remote",
        details: [
            "Led young participants in Eclectic Love, Ho to apply design thinking to AI and robotics solutions for gender equality challenges.",
            "Helped participants define their challenges, prioritize end-user needs, and craft prototypes and MVPs with thoughtful user experiences.",
        ],
    },
    {
        role: "AI Consulting Volunteer",
        organization: "United Nations Volunteers",
        type: "Seasonal",
        dates: "Jul 2022 – Dec 2025",
        location: "Burundi · Remote",
        details: [
            "Helped NGOs incorporate AI tools into their workflows to maximize efficiency.",
        ],
    },
    {
        role: "Multidisciplinary Designer",
        organization: "Joos",
        type: "Contract",
        dates: "Jan 2024 – Jun 2024",
        location: "London, United Kingdom · Remote",
        details: [
            "Designed decks, brand visibility artwork, templates, and motion graphics for the Joos app, Joos Box, Joos Solar, and other Joos products.",
        ],
    },
    {
        role: "3D Designer",
        organization: "Pageline Concepts",
        type: "Contract",
        dates: "Jan 2024 – Mar 2024",
        location: "Accra, Ghana · On-site",
        details: [
            "Designed 3D event setups and scenes, plus brand visibility artwork for Access Bank, Old Mutual, and Vidya Book Stores.",
        ],
    },
    {
        role: "3D Designer",
        organization: "Sodium Brand Solutions",
        type: "Contract",
        dates: "Jan 2023 – Dec 2023",
        location: "Accra, Ghana · On-site",
        details: [
            "Created 3D product and event setups and other design work for MTN, Enterprise Group, Sanlam, Synlab, DKT, and others.",
        ],
    },
    {
        role: "Senior Web Developer",
        organization: "HarTert Technologies Limited",
        type: "Contract",
        dates: "Aug 2022 – Jul 2023",
        location: "Accra, Ghana · Remote",
        details: [
            "Created custom web platform designs in Figma and redesigned the SmartSale website in WordPress, reducing load time by two-thirds by removing unused assets and plugins.",
            "Created graphic designs for the SmartSale marketing team.",
        ],
    },
    {
        role: "Product Manager",
        organization: "Apex & Over Ltd.",
        type: "Full-time",
        dates: "Nov 2021 – Jan 2023",
        location: "Accra, Ghana · Remote",
        details: [
            "Led design and management of the Zero Schools Under Trees web application, developed with a database to hold over 5,000 schools.",
            "Designed interfaces, wireframes, user flows, prototypes, and information architecture for client digital products.",
            "Managed design and development teams using Asana to coordinate product specifications and user experience.",
        ],
    },
    {
        role: "UX Designer",
        organization: "Layer5",
        type: "Part-time",
        dates: "Aug 2022 – Dec 2022",
        location: "Austin, Texas, United States · Remote",
        details: ["Contributed to the open-source Meshery project."],
    },
    {
        role: "Designer",
        organization: "BlueVyne",
        type: "Contract",
        dates: "Aug 2021 – Oct 2021",
        location: "Accra, Ghana · On-site",
        details: [
            "Designed for British Council, MasterCard, Kimo, mPharma, VW Trucks and Buses, and Scania West Africa.",
        ],
    },
    {
        role: "UX Design Volunteer",
        organization: "United Nations Volunteers",
        type: "Volunteer",
        dates: "Jan 2021 – Jul 2022",
        location: "Burundi · Remote",
        details: [
            "Designed UI/UX for apps and ERP multi-management software used by ASSAS, a non-profit in Burundi.",
        ],
    },
    {
        role: "Publishing Assistant (Supervisor)",
        organization: "EPP Books Services Ltd.",
        type: "Full-time",
        dates: "Sep 2019 – Mar 2021",
        location: "Accra, Ghana · On-site",
        details: [
            "Supervised publication design and development, generated progress reports, and collaborated with the publishing team to complete and redesign publications.",
        ],
    },
    {
        role: "Android Developer",
        organization: "Apex & Over Ltd.",
        type: "Part-time",
        dates: "Sep 2019 – Nov 2021",
        location: "Accra, Ghana",
        details: [
            "Developed and contributed to Android apps including Abakosem, U4nor, NSS Unofficial, iSee/Focal, Fudrin, and Fudrin Business.",
        ],
    },
    {
        role: "Publishing Intern",
        organization: "EPP Books Services Ltd.",
        type: "Internship",
        dates: "Jun 2019 – Sep 2019",
        location: "Accra, Ghana · On-site",
        details: ["Collaborated with the publishing team to redesign publications."],
    },
    {
        role: "Intern",
        organization: "University of Ghana",
        type: "Internship",
        dates: "Feb 2018 – May 2018",
        location: "Legon, Ghana · On-site",
        details: [],
    },
];

const education = [
    {
        school: "Kwame Nkrumah University of Science and Technology, Kumasi",
        qualification: "BA in Publishing Studies · First class honors",
        year: "2019",
        details:
            "Final-year project: The Orange Offline Publishing Dictionary, a native Kotlin Android application with a database of more than 5,000 terms.",
    },
    {
        school: "Pope John Senior High School and Minor Seminary",
        qualification:
            "WASSCE, General Science (Biology, Physics, Chemistry and Elective Mathematics)",
        year: "2013",
        details: "Biology, Physics, Chemistry, and Elective Mathematics.",
    },
];

const expertise = [
    {
        area: "Programming Skills",
        details:
            "Python, C++, Flutter, Scratch, InnoCode, PictoBlox, WeeeCode, MERN/PERN, NEXT+PG, and full-stack JavaScript frameworks.",
    },
    {
        area: "AI Skills",
        details:
            "Google Open Buildings, Google WAXAL, Ghana NLP, Moremi, Hugging Face, Kaggle, model distillation, open-weight models, prompt-context-loop engineering, Google CoLab, TensorFlow, and PyTorch.",
    },
    {
        area: "IoT, Microcontrollers & Kits",
        details:
            "Arduino, Raspberry Pi, Nvidia Jetson, BBC micro:bit, WeeeMake Kits, MC 4.0 Kits, InnoKits, XploreBot, HoleyBot, Hiwonder Kit, and LEGO kits.",
    },
    {
        area: "3D Modeling Tools",
        details: "OnShape, SketchUp, and CADCraft.",
    },
    {
        area: "Robotics Technologies",
        details:
            "Unitree GO 2 EDU Quadruped, Mercury X1 Humanoid, Elephant Robotics Cobot Arms, 3D printing, Meta Quest VR/AR, Voltera PCB Printing, vriz, and Gazebo.",
    },
    {
        area: "AI & ML Tools",
        details:
            "Claude Code, GPT Codex, SpaceXAI Cursor, Replit, Lovable, Open Code, Ollama, LM Studio, Bolt.dev, Gemini, Google AI Tools, and Teachable Machine.",
    },
];

const achievements = [
    {
        text: "Co-authored a 2026 study of Lancaster University Ghana’s Emerging Technologies Centre as a community of practice, published in the Proceedings of the Lancaster University Education Conference.",
        href: "/publications#paper",
        label: "View the publication",
    },
    {
        text: "My team placed second in the Stars League at the 2026 Ghana Robotics Competition.",
        href: "/featured#robotics-2026",
        label: "View the 2026 result",
    },
    {
        text: "Trained Lancaster University Ghana’s Team Ségulla for the 2025 Ghana Robotics Competition. In their debut, the students reached the overall semifinals and won the Engineers League Rising Star Award.",
        href: "/featured#robotics-2025",
        label: "View the Rising Star Award",
    },
    {
        text: "Coached Cyber Squad to first place in the Stars League at the 2024 Ghana Robotics Competition with a Raspberry Pi Pico-powered HoleyBot.",
        href: "/featured#robotics-competitions",
        label: "View the 2024 result",
    },
    {
        text: "Presented five free STEMBOTIKS tools for machine learning, 3D design, simulation, guided lessons and block-based coding at the Volta Tech & Innovation Summit 2026.",
        href: "/featured#vtis-2026",
        label: "Explore the summit presentation",
    },
    {
        text: "Taught in Lancaster University Ghana’s 2026 Emerging Technologies Bootcamp with Stanbic Bank Ghana. Thirty senior high school students completed nine capstone projects over eight weeks.",
        href: "/trainings#emerging-technologies-bootcamp-2026",
        label: "View the bootcamp",
    },
    {
        text: "Developed InnoCode at Innova Labs Ltd., a block-based programming environment that helps learners write C++ programs for locally manufactured robotics kits and test them in a simulator.",
        href: "/projects#innocode",
        label: "Explore InnoCode",
    },
];

const collaborators =
    "United Nations Volunteers, British Council Ghana, MTN Ghana, mPharma, Ghana Tourism Authority, FDA Ghana, Teens In AI, DataKirk, BOST, and Scania West Africa.";

const technicalFocus =
    "My technical focus spans artificial intelligence (AI), machine learning (ML), the Internet of Things (IoT), and AI-powered connected systems (AIoT). I work with augmented and virtual reality (AR/VR), 3D modelling and printing, and microcontroller-based systems that integrate sensors, actuators, displays, and power components. Software development connects these areas, from web and mobile applications to the software that powers connected devices.";

const certifications = [
    {
        name: "KNUST Entrepreneurship Clinic Certificate",
        issuer: "Kwame Nkrumah University of Science and Technology, Kumasi",
        issued: "Mar 2019",
        href: "https://drive.google.com/file/d/140KTz17eM-6jPpCICZAXdVuvf_hQaVUt/view",
    },
    {
        name: "IMUN Online Conference 47.0",
        issuer: "International MUN",
        issued: "Mar 2021",
        href: "https://drive.google.com/file/d/14ErTDlyDN_b_vbg7Ki1Qqar9WD3G_D2b/view",
    },
    {
        name: "HarvardX: CS50's Introduction to Artificial Intelligence with Python",
        issuer: "edX",
        issued: "Jun 2021",
    },
    {
        name: "HarvardX: CS50's Introduction to Programming with Python",
        issuer: "edX",
        issued: "May 2021",
    },
    {
        name: "HarvardX: Machine Learning and AI with Python",
        issuer: "edX",
        issued: "Jan 2022",
    },
    {
        name: "HarvardX: CS50's Introduction to Programming with Scratch",
        issuer: "edX",
        issued: "Oct 2022",
    },
    {
        name: "Gemini: Prompt Design in Vertex AI Skill Badge",
        issuer: "Google",
        issued: "Mar 2025",
        href: "https://www.credly.com/badges/689ac5aa-3ced-4e55-a470-bbf3afe3f68d/linked_in_profile",
    },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-paper text-ink">
            <PortfolioHeader />
            <div className="mx-auto max-w-7xl px-6 md:px-12">
                <Link
                    href="/"
                    className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-ink-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                    Home
                </Link>

                <CollapsibleSection
                    title="About me"
                    headingLevel="h1"
                    className="border-b border-rule py-10 lg:py-14"
                    summaryClassName="py-0"
                    titleClassName="font-display max-w-4xl text-2xl uppercase leading-tight tracking-[0.12em] text-ink md:text-[2.5rem]"
                    contentClassName="grid gap-8 pt-6 pb-0 lg:grid-cols-[1fr_20rem] lg:items-end"
                >
                    <p className="max-w-3xl text-lg leading-8 text-ink">
                        I&apos;m Desmond Kwame Nunoo, a technology professional,
                        STEM educator, and designer based in Ghana. I bring
                        together software, robotics, AI, and design to help
                        people turn ideas into useful products and learning
                        experiences.
                    </p>
                    <div className="text-sm leading-6 text-ink-muted lg:justify-self-end">
                        <p className="font-medium text-ink">Accra, Ghana</p>
                        <p>STEM education · Robotics · AI · Product design</p>
                        <Link
                            href="mailto:desmondknunoo@gmail.com"
                            className="mt-4 inline-flex items-center gap-2 text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-accent"
                        >
                            <Mail className="h-4 w-4" />
                            Get in touch
                        </Link>
                        <nav aria-label="Research profiles" className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                            {researchProfiles.map((profile) => (
                                <Link
                                    key={profile.label}
                                    href={profile.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center gap-1.5 text-sm text-ink underline decoration-ink/40 underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                >
                                    {profile.label}
                                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                                </Link>
                            ))}
                            <Link href="/publications" className="inline-flex min-h-11 items-center text-sm text-ink underline decoration-ink/40 underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                                Publications
                            </Link>
                        </nav>
                    </div>
                </CollapsibleSection>

                <CollapsibleSection
                    title="Areas of expertise"
                    summaryDescription="A multidisciplinary toolkit across technology, product, design, and education."
                    className="py-12 lg:py-16"
                    summaryClassName="py-0 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-16"
                    titleClassName="font-display text-[13px] uppercase tracking-[0.22em] text-ink"
                    contentClassName="pt-6 lg:pl-[calc(14rem+4rem)]"
                >
                    <dl className="divide-y divide-rule">
                        {expertise.map((item) => (
                            <div key={item.area} className="grid gap-2 py-5 first:pt-0 sm:grid-cols-[13rem_1fr] sm:gap-6">
                                <dt className="font-medium text-ink">{item.area}</dt>
                                <dd className="text-sm leading-6 text-ink">{item.details}</dd>
                            </div>
                        ))}
                    </dl>
                </CollapsibleSection>

                <CollapsibleSection
                    title="Experience"
                    summaryDescription="Building technology and learning programs across software, robotics, design, and education."
                    className="py-12 lg:py-16"
                    summaryClassName="py-0 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-16"
                    titleClassName="font-display text-[13px] uppercase tracking-[0.22em] text-ink"
                    contentClassName="pt-6 lg:pl-[calc(14rem+4rem)]"
                >
                    <div className="divide-y divide-rule">
                        {experience.map((item) => (
                            <CollapsibleSection
                                key={`${item.organization}-${item.role}`}
                                title={item.role}
                                headingLevel="h3"
                                summaryDescription={`${item.organization} · ${item.type}`}
                                summaryDescriptionClassName="!mt-1 text-ink"
                                initiallyOpen={false}
                                className="py-5"
                                summaryClassName="py-0"
                                titleClassName="text-lg font-medium"
                                contentClassName="mt-4 grid gap-4 pb-0 sm:grid-cols-[14rem_minmax(0,1fr)]"
                            >
                                <p className="text-sm leading-6 text-ink-muted sm:order-2 sm:text-right">
                                    {item.dates}<span className="mt-1 block">{item.location}</span>
                                </p>
                                {item.details.length > 0 && (
                                    <ul className="space-y-2 text-sm leading-6 text-ink sm:order-1">
                                        {item.details.map((detail) => (
                                            <li key={detail} className="flex gap-3">
                                                <span aria-hidden="true" className="text-ink-faint">—</span>
                                                <span>{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </CollapsibleSection>
                        ))}
                    </div>
                </CollapsibleSection>

                <CollapsibleSection
                    id="notable-achievements"
                    title="Notable achievements"
                    summaryDescription="Research, robotics competition results, STEM teaching and software."
                    className="py-12 lg:py-16"
                    summaryClassName="py-0 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-16"
                    titleClassName="font-display text-[13px] uppercase tracking-[0.22em] text-ink"
                    contentClassName="pt-6 lg:pl-[calc(14rem+4rem)]"
                >
                    <ul className="max-w-3xl divide-y divide-rule">
                        {achievements.map((achievement) => (
                            <li key={achievement.label} className="py-5 first:pt-0">
                                <p className="text-sm leading-6 text-ink">{achievement.text}</p>
                                <Link
                                    href={achievement.href}
                                    className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm text-ink underline decoration-ink/40 underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                >
                                    {achievement.label}
                                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </CollapsibleSection>

                <CollapsibleSection
                    title="Education"
                    summaryDescription="A foundation in science, programming, and design."
                    className="py-12 lg:py-16"
                    summaryClassName="py-0 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-16"
                    titleClassName="font-display text-[13px] uppercase tracking-[0.22em] text-ink"
                    contentClassName="pt-6 lg:pl-[calc(14rem+4rem)]"
                >
                    <div>
                        {education.map((item) => (
                            <CollapsibleSection
                                key={item.school}
                                title={item.school}
                                headingLevel="h3"
                                summaryDescription={`${item.qualification} · ${item.year}`}
                                summaryDescriptionClassName="!mt-1 text-ink"
                                initiallyOpen={false}
                                className="py-5"
                                summaryClassName="py-0"
                                titleClassName="text-lg font-medium"
                            >
                                <p className="text-sm leading-6 text-ink-muted">{item.details}</p>
                            </CollapsibleSection>
                        ))}
                    </div>
                </CollapsibleSection>

                <CollapsibleSection
                    title="Collaborations"
                    summaryDescription="Organizations and teams I&apos;ve worked with."
                    className="py-12 lg:py-16"
                    summaryClassName="py-0 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-16"
                    titleClassName="font-display text-[13px] uppercase tracking-[0.22em] text-ink"
                    contentClassName="pt-6 lg:pl-[calc(14rem+4rem)]"
                >
                    <p className="max-w-3xl text-sm leading-7 text-ink">
                        {collaborators}
                    </p>
                </CollapsibleSection>

                <CollapsibleSection
                    title="Technical focus"
                    summaryDescription="AI, connected hardware, immersive technology, 3D design, and software development."
                    className="py-12 lg:py-16"
                    summaryClassName="py-0 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-16"
                    titleClassName="font-display text-[13px] uppercase tracking-[0.22em] text-ink"
                    contentClassName="pt-6 lg:pl-[calc(14rem+4rem)]"
                >
                    <p className="max-w-3xl text-sm leading-7 text-ink">
                        {technicalFocus}
                    </p>
                </CollapsibleSection>

                <CollapsibleSection
                    title="Certificates"
                    summaryDescription="Selected professional development and credentials."
                    className="py-12 lg:py-16"
                    summaryClassName="py-0 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-16"
                    titleClassName="font-display text-[13px] uppercase tracking-[0.22em] text-ink"
                    contentClassName="pt-6 lg:pl-[calc(14rem+4rem)]"
                >
                    <ul className="divide-y divide-rule">
                        {certifications.map((item) => (
                            <li key={item.name} className="flex flex-col justify-between gap-3 py-5 first:pt-0 sm:flex-row sm:items-center">
                                <div>
                                    <h3 className="font-medium">{item.name}</h3>
                                    <p className="mt-1 text-sm text-ink-muted">
                                        {item.issuer} <span aria-hidden="true">·</span> Issued {item.issued}
                                    </p>
                                </div>
                                {item.href && (
                                    <Link
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex w-fit shrink-0 items-center gap-2 text-sm text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-accent"
                                    >
                                        View credential
                                        <ArrowUpRight className="h-4 w-4" />
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                </CollapsibleSection>

                <CollapsibleSection
                    title="Interested in working together?"
                    className="mb-16 border-t border-rule pt-8"
                    summaryClassName="py-0"
                    titleClassName="text-lg font-medium text-ink"
                    contentClassName="pt-5"
                >
                    <Link
                        href="mailto:desmondknunoo@gmail.com"
                        className="inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-accent"
                    >
                        Let&apos;s talk
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </CollapsibleSection>
            </div>
            <Footer />
        </main>
    );
}
