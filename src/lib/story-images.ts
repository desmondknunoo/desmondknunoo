// Reviewed local photographs and programme coverage images.
export type StoryImage = { src: string; alt: string; fit?: 'cover' | 'contain' }

export const weekendPhotos: StoryImage[] = [
    {
        "src": "/images/stories/etc-1.webp",
        "alt": "Weekend Programme — facilitator"
    },
    {
        "src": "/images/stories/etc-2.webp",
        "alt": "Robotics lesson — live demonstration"
    },
    {
        "src": "/images/stories/weekend-robotics-explanation.webp",
        "alt": "Weekend Programme — explaining a robotics demonstration"
    },
    {
        "src": "/images/stories/weekend-vr-experience.webp",
        "alt": "Weekend Programme — students exploring virtual reality"
    },
    {
        "src": "/images/stories/weekend-robotics-teaching.webp",
        "alt": "Weekend Programme — teaching students around a robot"
    }
]

export const kglPhotos: StoryImage[] = [
    {
        "src": "/images/stories/etc-6.webp",
        "alt": "Bootcamp — certificate presentation"
    },
    {
        "src": "/images/stories/etc-8.webp",
        "alt": "Bootcamp — hands-on guidance"
    },
    {
        "src": "/images/stories/etc-7.webp",
        "alt": "Bootcamp — team activity"
    },
    {
        "src": "/images/stories/etc-11.webp",
        "alt": "Emerging Technologies — cohort"
    }
]

export const stanbicPhotos: StoryImage[] = [
    {
        "src": "/images/stories/stanbic-1.webp",
        "alt": "Second Emerging Technologies Bootcamp cohort"
    },
    {
        "src": "/images/stories/stanbic-2.webp",
        "alt": "Bootcamp presentations at Stanbic"
    },
    {
        "src": "/images/stories/stanbic-3.webp",
        "alt": "Students working with laptops and microcontrollers"
    }
]

export const etcOpeningPhotos: StoryImage[] = [
    {
        "src": "/images/stories/etc-4.webp",
        "alt": "ETC unveiling — demonstration"
    },
    {
        "src": "/images/stories/etc-5.webp",
        "alt": "ETC unveiling — robot showcase"
    }
]

export const designThinkingSlides: StoryImage[] = [
    "Design Thinking: People Before Solutions",
    "Using artificial intelligence to solve real problems in Ghana",
    "People Before Solutions",
    "Meet the facilitator, Desmond Kwame Nunoo",
    "Discovery",
    "Your mission: identify a problem worth solving",
    "Look beyond the solution you want to build",
    "Session objectives",
    "Identify the person or community affected",
    "Frame the problem clearly",
    "Question what you still need to learn",
    "The solution trap",
    "What is design thinking?",
    "Design thinking introduction",
    "Focus on the people affected by the problem",
    "Avoid guessing what someone wants",
    "Talk, brainstorm, test, and improve",
    "The solution trap introduction",
    "A solution looking for a problem",
    "Your Discover handoff",
    "Activity: Who is experiencing the problem?",
    "Activity: Problem or solution?",
    "From solution-first to people-first",
    "Activity: Good problems create good questions",
    "Innovation Lab readiness checklist",
    "Activity: Problem Safari",
].map((title, index) => {
    const number = index + 1
    return {
        src: `/images/stories/techspark-slides/slide-${String(number).padStart(2, '0')}.webp`,
        alt: `Slide ${number}: ${title}`,
        fit: 'contain',
    }
})

export const googleVisitPhotos: StoryImage[] = [
    {
        "src": "/images/stories/google-visit-cohort.webp",
        "alt": "Google Accra visit — cohort photograph"
    },
    {
        "src": "/images/stories/google-visit-discussion.webp",
        "alt": "Google Accra visit — discussion with the group"
    },
    {
        "src": "/images/stories/google-visit-facilitators.webp",
        "alt": "Google Accra visit — facilitators and hosts"
    },
    {
        "src": "/images/stories/pictures-6.webp",
        "alt": "Google visit — group"
    },
    {
        "src": "/images/stories/pictures-7.webp",
        "alt": "Google visit — individual portrait"
    },
    {
        "src": "/images/stories/etc-14.webp",
        "alt": "Google visit — learning session"
    }
]

export const galaxyPhotos: StoryImage[] = [
    {
        "src": "/images/stories/etc-9.webp",
        "alt": "Science & Makers’ Fair — recognition"
    },
    {
        "src": "/images/stories/galaxy-judges.webp",
        "alt": "Galaxy Science & Makers’ Fair — judges"
    },
    {
        "src": "/images/stories/galaxy-project-discussion.webp",
        "alt": "Galaxy Science & Makers’ Fair — discussing a student project"
    },
    {
        "src": "/images/stories/galaxy-student-project.webp",
        "alt": "Galaxy Science & Makers’ Fair — students and their project"
    }
]

export const robotics2024Photos: StoryImage[] = [
    { src: "/images/stories/pictures-10.webp", alt: "Cyber Squad in orange shirts with the 2024 Stars League trophy", fit: "contain" },
    { src: "/images/stories/pictures-11.webp", alt: "Cyber Squad receiving its first-place award in 2024", fit: "contain" },
]

export const robotics2026Photos: StoryImage[] = [
    { src: "/images/stories/grc-2026-team.webp", alt: "The blue-shirt team at the 2026 Ghana Robotics Competition, photographed by Xplore League", fit: "contain" },
    { src: "/images/stories/pictures-14.webp", alt: "The 2026 robotics team in blue shirts with their medals and trophies", fit: "contain" },
    { src: "/images/stories/pictures-15.webp", alt: "The 2026 robotics team celebrating with their awards", fit: "contain" },
]

export const roboticsTrainingPhotos: StoryImage[] = [
    {
        "src": "/images/stories/pictures-12.webp",
        "alt": "Robotics — hands-on guidance"
    },
    {
        "src": "/images/stories/pictures-13.webp",
        "alt": "Robotics — competition table"
    }
]

export const emergingWeekendPhotos: StoryImage[] = [
    {
        "src": "/images/stories/pictures-3.webp",
        "alt": "Automation Weekend Programme — cohort"
    },
    {
        "src": "/images/stories/pictures-4.webp",
        "alt": "Automation Weekend Programme — presentation in progress"
    },
    {
        "src": "/images/stories/pictures-5.webp",
        "alt": "Automation Weekend Programme — certificate presentation",
        "fit": "contain"
    }
]

export const workshopPhotos: StoryImage[] = [
    {
        "src": "/images/stories/pictures-2.webp",
        "alt": "Workshop / cohort group"
    },
    {
        "src": "/images/stories/etc-3.webp",
        "alt": "ETC — presentation in progress"
    },
    {
        "src": "/images/stories/etc-12.webp",
        "alt": "Workshop — individual guidance"
    },
    {
        "src": "/images/stories/workshop-guidance.webp",
        "alt": "Workshop — guidance during laptop-based activities"
    }
]

export const labVisitPhotos: StoryImage[] = [
    {
        "src": "/images/stories/pictures-8.webp",
        "alt": "Computer Science Society Week Celebration — February 2026",
        "fit": "contain"
    },
    {
        "src": "/images/stories/pictures-9.webp",
        "alt": "Participants at the February 2026 Computer Science Society Week Celebration",
        "fit": "contain"
    }
]

export const bootcampVisitPhotos: StoryImage[] = [
    {
        "src": "/images/stories/etc-13.webp",
        "alt": "Bootcamp visit — discussion"
    },
    {
        "src": "/images/stories/etc-15.webp",
        "alt": "Bootcamp visit — arrival"
    }
]

export const etcVisitPhotos: StoryImage[] = [
    {
        "src": "/images/stories/etc-school-visit.webp",
        "alt": "School visit — students touring the ETC"
    },
    {
        "src": "/images/stories/etc-robot-demonstration.webp",
        "alt": "ETC visit — a robotics demonstration"
    },
    {
        "src": "/images/stories/etc-visitor-discussion.webp",
        "alt": "ETC visit — discussion around the equipment"
    },
    {
        "src": "/images/stories/etc-equipment-demonstration.webp",
        "alt": "ETC visit — exploring equipment in the lab"
    }
]
