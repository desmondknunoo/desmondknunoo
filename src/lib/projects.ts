export type PortfolioProject = {
    id?: string
    title: string
    role?: string
    date: string | null
    description: string
    tags: string
    image?: string
    imageFit?: 'contain' | 'cover'
    links: { label: string; url: string }[]
}

export const portfolioProjects: PortfolioProject[] = [
    {
        id: "lug-cobot-studio",
        title: "LUG Cobot Studio",
        date: "2026",
        role: "Software development",
        description: "A robotics programming platform for desktop collaborative arms at Lancaster University Ghana. It supports block-based and Python programming, simulation, and vision-guided sorting with grasp verification, retries and camera-to-robot calibration.",
        tags: "Python • OpenCV • ArUco • Robotics • Visual Programming",
        links: [{ label: "Source code on GitHub", url: "https://github.com/desmondknunoo/LUG_Cobot_Studio" }],
    },
    {
        "id": "nephlim",
        "title": "Nephlim",
        "date": "2026",
        "role": "Personal project",
        "description": "A desktop assistant for macOS that responds to voice commands and can interact with applications. It supports wake-word detection, spoken replies, and confirmations before selected actions.",
        "tags": "Rust • Swift • Speech Recognition • macOS Accessibility",
        "links": [
            {
                "label": "Source code on GitHub",
                "url": "https://github.com/desmondknunoo/Nephlim"
            }
        ]
    },
    {
        "id": "alkebulan",
        "title": "Alkebulan",
        "date": "2026",
        "role": "Game prototype",
        "description": "A 3D adventure game prototype set in Africa’s Rift Valley. Players explore, track wildlife, craft items and complete quests. The prototype supports first- and third-person views and a browser-playable WebGL build.",
        "tags": "Unity 6 • C# • Blender • WebGL",
        "links": []
    },
    {
        "id": "super-opencode",
        "title": "Super OpenCode",
        "date": "2026",
        "role": "Software development",
        "description": "A cross-platform desktop coding workspace that connects cloud and local AI models. It supports parallel project sessions, task queues, a terminal, file management and Git change tracking.",
        "tags": "Rust • OpenCode • OpenRouter • GitHub Actions",
        "links": [
            {
                "label": "Source code on GitHub",
                "url": "https://github.com/desmondknunoo/super-opencode"
            }
        ]
    },
    {
        "id": "innolearn",
        "title": "InnoLearn",
        "date": "2026",
        "role": "Software development at Innova Labs Ltd.",
        "description": "An interactive STEM learning platform with robotics lessons, virtual labs and classroom tools. Teachers can assign work, run quizzes and track progress, while students can practise with simulations and circuit-building exercises.",
        "tags": "Next.js • TypeScript • Supabase • Godot • STEM Education",
        "links": [
            {
                "label": "Open InnoLearn",
                "url": "https://learn.stembotiks.com"
            }
        ]
    },
    {
        "id": "stembotiks",
        "title": "STEMBOTIKS",
        "date": "2026",
        "role": "Software development at Innova Labs Ltd.",
        "description": "A website for STEM programmes, robotics kits and training, with a software distribution portal for tools including InnoCode, InnoCAD and InnoControl.",
        "tags": "Next.js • TypeScript • STEM Education • Software Distribution",
        "links": [
            {
                "label": "Visit STEMBOTIKS",
                "url": "https://stembotiks.com"
            },
            {
                "label": "Downloads on GitHub",
                "url": "https://github.com/desmondknunoo/stembotiks-downloads"
            }
        ],
        "image": "/logos/stembotiks.png",
        "imageFit": "contain"
    },
    {
        "id": "innova-labs-website",
        "title": "Innova Labs Corporate Website",
        "date": "2026",
        "role": "Software development at Innova Labs Ltd.",
        "description": "The Innova Labs corporate site showcases technology services, educational initiatives and training programmes. It includes service pages, an insights section and reusable responsive components.",
        "tags": "Next.js • React • TypeScript • Tailwind CSS",
        "links": [
            {
                "label": "Visit Innova Labs",
                "url": "https://theinnovalabs.com"
            }
        ],
        "image": "/logos/innova-labs.png",
        "imageFit": "contain"
    },
    {
        "id": "automatic-water-dispenser",
        "title": "Automatic Water Dispenser",
        "date": "2023",
        "role": "Student build after my STEMR Tech Labs training",
        "description": "Students at Sraha AdMa Basic School built a contactless dispenser. An infrared sensor detects a hand or cup and a servo opens the tap. An LED indicates when it is dispensing.",
        "tags": "STEM Education • Arduino Uno • PictoBlox",
        "links": [
            {
                "label": "View student demonstration",
                "url": "https://x.com/desmondknunoo/status/1787219874860736938"
            }
        ]
    },
    {
        "id": "smart-dryline",
        "title": "Smart Dryline",
        "date": "2023",
        "role": "Student build after my STEMR Tech Labs training",
        "description": "Students from Adenta Community School built a model clothesline that retracts under cover when its rain sensor detects water. Stepper motors move the line and an LCD displays its status.",
        "tags": "STEM Education • Arduino Uno • PictoBlox",
        "links": [
            {
                "label": "View student demonstration",
                "url": "https://x.com/desmondknunoo/status/1787220622461833368"
            }
        ]
    },
    {
        "id": "smart-watering-system",
        "title": "Smart Watering System",
        "date": "2023",
        "role": "Student build after my STEMR Tech Labs training",
        "description": "A Mercy Islamic JHS student built an irrigation prototype that uses a soil moisture sensor. When the soil becomes too dry, a relay switches on a pump to water the plant.",
        "tags": "STEM Education • Arduino Uno • PictoBlox",
        "links": [
            {
                "label": "View student demonstration",
                "url": "https://x.com/desmondknunoo/status/1787220915878572095"
            }
        ]
    },
    {
        "id": "obstacle-avoidance-boat",
        "title": "Obstacle Avoidance Boat",
        "date": "2023",
        "role": "Student build after my STEMR Tech Labs training",
        "description": "Students prototyped an autonomous boat using a plastic bottle hull. A forward-facing ultrasonic sensor measures distance so the controller can respond to obstacles.",
        "tags": "STEM Education • Arduino Uno • PictoBlox",
        "links": [
            {
                "label": "View student demonstration",
                "url": "https://x.com/desmondknunoo/status/1787221051832758441"
            }
        ]
    },
    {
        "id": "smart-trash-can",
        "title": "Smart Trash Can",
        "date": "2023",
        "role": "Student build after my STEMR Tech Labs training",
        "description": "Students built two versions of a hands-free bin. An ultrasonic sensor detects an approaching hand and a servo lifts the lid.",
        "tags": "STEM Education • Arduino Uno • PictoBlox",
        "links": [
            {
                "label": "View student demonstration",
                "url": "https://x.com/desmondknunoo/status/1787221156027568494"
            }
        ]
    },
    {
        "id": "mining-reports",
        "title": "Mining Reports",
        "date": "2026",
        "role": "Software development",
        "description": "Daily production, fleet and safety reporting for open-pit mining contracts. Engineers record each shift on a tablet at the pit, and the app works out every figure, rolls days up into weeks, months, quarters and years, and sends each report for manager approval. It works offline and backs up when there is signal.",
        "tags": "Software Development • UI Design • Data",
        "image": "/images/projects/mining-reports-mockup.webp",
        "links": []
    },
    {
        "id": "innocode",
        "title": "InnoCode",
        "date": "2026",
        "role": "Software development",
        "description": "A web and desktop block-based programming environment for robotics and embedded systems. It generates C++ from visual blocks, supports USB firmware uploads, and lets learners test programs in the InnoCode Simulator.",
        "tags": "TypeScript • React • Electron • C++ • Arduino",
        "image": "/logos/innocode.png",
        "imageFit": "contain",
        "links": [{"label": "Try block-based coding", "url": "https://code.stembotiks.com"}, {"label": "Documentation on GitHub", "url": "https://github.com/desmondknunoo/innocode-documentation"}]
    },
    {
        "id": "innoml",
        "title": "InnoML",
        "date": "2026",
        "role": "Software development",
        "description": "Trains image, pose and sound models in the browser so students can teach a computer to recognise things and use the result in their InnoCode projects. An advanced section builds models from text and numbers and explains each result. Everything runs on the student's laptop with TensorFlow.js.",
        "tags": "Software Development • Machine Learning • Education",
        "image": "/images/projects/innoml-mockup.webp",
        "links": [{"label": "Try machine learning", "url": "https://ml.stembotiks.com"}]
    },
    {
        "id": "innocode-simulator",
        "title": "InnoCode Simulator",
        "date": "2026",
        "role": "Software development",
        "description": "Runs the programs students build in InnoCode on a simulated Arduino Uno, with InnoKit's motors, sensors, servo and Bluetooth module and a serial monitor, so a lesson works without the hardware.",
        "tags": "Software Development • Education • Microcontrollers",
        "image": "/images/projects/innocode-simulator-mockup.webp",
        "links": [{"label": "Open the simulator", "url": "https://sim.stembotiks.com"}]
    },
    {
        "id": "innocontrol",
        "title": "InnoControl",
        "date": "2026",
        "role": "Software development",
        "description": "A Flutter app for Android and iOS that controls Arduino, ESP32 and Raspberry Pi Pico projects over Bluetooth: switches, an RGB colour wheel, a gamepad, a car controller, a keypad, a terminal, voice commands and the phone's sensors. It is built for students who program their boards with block code.",
        "tags": "Mobile • Robotics • Education",
        "image": "/images/projects/innocontrol-mockup.webp",
        "links": [
            {
                "label": "Download",
                "url": "https://stembotiks.com/innocontrol"
            }
        ]
    },
    {
        "id": "innocad",
        "title": "InnoCAD",
        "date": "2026",
        "role": "Software development",
        "description": "A free 3D design app for students to design parts and models for their projects, in the browser or as a desktop app for Windows, macOS and Linux.",
        "tags": "Software Development • 3D Design • Education",
        "image": "/logos/innocad.png",
        "imageFit": "contain",
        "links": [
            {
                "label": "Download",
                "url": "https://stembotiks.com/innocad"
            }
        ]
    },
    {
        "id": "innokit",
        "title": "InnoKit",
        "date": "2025",
        "role": "Contributor",
        "description": "Contributed to InnoKit, a robotics learning kit.",
        "tags": "ROBOTICS • EDUCATION • COLLABORATION",
        "image": "/logos/innokit.png",
        "imageFit": "contain",
        "links": [
            {
                "label": "Download",
                "url": "https://stembotiks.com/innokit"
            }
        ]
    },
    {
        "id": "abakosem-puzzle",
        "title": "Abakosem Puzzle",
        "date": "2022, rebuilt in 2026",
        "role": "Own project",
        "description": "My Ghana history picture-puzzle game, rebuilt in Flutter from the original Android app for iOS, Android, web, and desktop: slide the tiles back into place while timed history questions pop up. Its admin platform, built with React and Supabase, manages stages, questions, live classroom quizzes, and leaderboards without an app update.",
        "tags": "Software Development • UI Design",
        "image": "/images/projects/abakosem-puzzle.webp",
        "links": []
    },
    {
        "id": "u4nor",
        "title": "U4nor",
        "date": "2019–2021",
        "role": "UI/UX design and Android development",
        "description": "An Android app with campus news curated for tertiary students in Ghana: news, trending stories, rumours, events, and entertainment.",
        "tags": "UI/UX Design • Android",
        "image": "/images/u4norImage.jpg",
        "links": [
            {
                "label": "Behance",
                "url": "https://www.behance.net/gallery/91548529/U4nor-Android-App-UIUX"
            },
            {
                "label": "Google Play Store",
                "url": "https://play.google.com/store/apps/details?id=com.u4nor.android"
            }
        ]
    },
    {
        "id": "el-balakk",
        "title": "El-Balakk",
        "date": "2026",
        "role": "Software work through Achendo",
        "description": "Website for El-Balakk, a mining support, civil works, and equipment rental company in Oyarifa, Accra: home, about, services, fleet, and contact pages.",
        "tags": "Website Design • Web Development",
        "image": "/images/projects/el-balakk.webp",
        "links": [
            {
                "label": "Website",
                "url": "https://el-balakk.vercel.app"
            }
        ]
    },
    {
        "id": "friends-of-nicu",
        "title": "Friends of NICU",
        "date": "2026",
        "role": "Software work through Achendo",
        "description": "Website for Friends of NICU Global, a charity supporting premature babies and their families in Ghana: an outreach gallery by hospital, volunteer and emotional-support forms, and donations through Paystack.",
        "tags": "Website Design • Web Development",
        "image": "/images/projects/friends-of-nicu.webp",
        "links": [
            {
                "label": "Website",
                "url": "https://www.friendsofnicuglobal.org"
            }
        ]
    },
    {
        "id": "squeeze",
        "title": "Squeeze",
        "date": "2026",
        "role": "Software work through Achendo",
        "description": "A native macOS app for on-device video compression. It combines SwiftUI, FFmpeg and Apple VideoToolbox for drag-and-drop encoding, configurable quality and resolution, HDR tone mapping and live progress.",
        "tags": "Swift • SwiftUI • FFmpeg • Apple VideoToolbox",
        "image": "/images/projects/squeeze.webp",
        "links": [
            {
                "label": "Source code",
                "url": "https://github.com/desmondknunoo/squeeze"
            }
        ]
    },
    {
        "id": "waaf-agro",
        "title": "WAAF Agro",
        "date": "2026",
        "role": "Software work through Achendo",
        "description": "A rebuild of the website for WAAF Agro, an agro-inputs importer and distributor in Ghana: a product catalogue, six branch pages, news, a photo gallery, and a contact form.",
        "tags": "Website Design • Web Development",
        "image": "/images/projects/waaf-agro.webp",
        "links": []
    },
    {
        "id": "keyring",
        "title": "Keyring",
        "date": "2026",
        "role": "Software work through Achendo",
        "description": "An offline two-factor authenticator built with Rust and Tauri. It generates time-based codes, imports accounts from QR codes and stores credentials in a local AES-256-GCM vault protected by Touch ID or a PIN.",
        "tags": "Rust • Tauri • TOTP • Desktop Software",
        "image": "/images/projects/keyring.webp",
        "links": []
    },
    {
        "id": "a-chroma",
        "title": "A-Chroma",
        "date": "2026",
        "role": "Software work through Achendo",
        "description": "Brand and website for A-Chroma, a colour tool website: a palette generator and a visual gradient editor that can also build a gradient from an uploaded image.",
        "tags": "Branding • Website Design • Web Development",
        "image": "/images/projects/a-chroma.webp",
        "links": [{"label": "Website", "url": "https://a-chroma.vercel.app"}, {"label": "Source code on GitHub", "url": "https://github.com/desmondknunoo/a-chroma"}]
    },
    {
        "id": "antrak",
        "title": "Antrak Express Delivery Management Software Suite",
        "date": "2026",
        "role": "Contributor",
        "description": "Contributed to Antrak Express’s delivery management suite, which includes the customer-facing website and portal, an admin dashboard, a mobile driver app, and a web app for the user guide.",
        "tags": "Software Development • Web Development • Mobile",
        "image": "/images/projects/antrak-express-mockup.webp",
        "links": []
    },
    {
        "id": "zomo-delivery-marketplace",
        "title": "Zomo Delivery Marketplace",
        "date": "2026",
        "role": "Software development",
        "description": "A courier marketplace in Ghana: customers compare local couriers, see the price before booking, and track parcels to the door, with no app or account needed. It has a React customer portal and admin dashboard, a Flutter driver app for Android and iOS, and a Firebase backend.",
        "tags": "Software Development • Web Development • Mobile",
        "image": "/images/projects/zomo-delivery-marketplace-mockup.webp",
        "links": []
    }
]

export const earlierProjects: PortfolioProject[] = [
    {
        title: 'SmartSale ERP Website - Redesign',
        date: '2022–2023',
        description: 'Integrated technology for managing your business.',
        tags: 'UI/UX • WEB • PRODUCT',
        image: '/images/sserpImage.jpg',
        links: [
            { label: 'Figma Prototype', url: 'https://www.figma.com/proto/HdGJI0rx0r2xWJodWBqXvC/SmartSale-Website---Redesign' },
            { label: 'Website', url: 'https://smartsaleerp.com' }
        ]
    },
    {
        title: 'Kampuze',
        date: null,
        description: 'Buy and sell music on Kampuze on your smartphone.',
        tags: 'UI/UX • PRODUCT • MOBILE • iOS',
        image: '/images/kampuzeImage.jpg',
        links: [
            { label: 'Figma Prototype', url: 'https://www.figma.com/proto/oiJYt62X4b2nbWeCQdVVat/Kampuze-Music' }
        ]
    },
    {
        title: 'U4nor',
        date: '2019–2021',
        description: 'Relevant and reliable campus news curated for tertiary students in Ghana.',
        tags: 'UI/UX • PRODUCT • MOBILE • ANDROID',
        image: '/images/u4norImage.jpg',
        links: [
            { label: 'Behance', url: 'https://www.behance.net/gallery/91548529/U4nor-Android-App-UIUX' },
            { label: 'Google Play Store', url: 'https://play.google.com/store/apps/details?id=com.u4nor.android' }
        ]
    }
]