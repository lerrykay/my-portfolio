export const projects = [
  {
    slug: "lerrymusic",
    title: "LerryMusic",
    category: ["Full Stack", "Frontend", "Backend"],
    description:
      "A full-stack music application built to provide users with a platform for discovering, listening to and managing music.",

    image: "/projects/lerrymusic/cover.png",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "Mongoose",
      "Cloudinary",
    ],

    liveUrl: "https://lerry-music.vercel.app",
    githubUrl: "https://github.com/lerrykay/lerryMusic",

    overview:
      "LerryMusic is a full-stack music application developed to bring music discovery, playback and content management together in one platform. It features user authentication, music management functionality and an administrative interface.",

    problem:
      "Music platforms require an accessible and organised environment where users can explore and listen to music while administrators manage the platform's content. LerryMusic explores how modern web technologies can be used to build such an experience.",

    features: [
      "User registration and authentication",
      "Music browsing and playback",
      "Music content management",
      "Administrative dashboard",
      "Notification system",
      "Password reset functionality",
      "Protected application routes",
      "Cloud-based media management",
    ],

    contribution:
      "I designed and developed LerryMusic as a full-stack web application, working across the frontend, backend, database integration, authentication, music management and application deployment.",

    challenges: [
      "Implementing secure user authentication and protected application routes.",
      "Integrating MongoDB with the application using Mongoose.",
      "Managing media uploads and storage through Cloudinary.",
      "Connecting frontend interfaces with backend functionality.",
      "Preparing the application for production deployment and resolving deployment-related issues.",
    ],

    lessons: [
      "Improved my understanding of full-stack application architecture.",
      "Gained practical experience integrating MongoDB and Mongoose.",
      "Strengthened my understanding of authentication and application security.",
      "Learned more about cloud media management using Cloudinary.",
      "Improved my experience deploying and debugging production applications.",
    ],

    futureImprovements: [
      "Improve the mobile user experience and application responsiveness.",
      "Introduce personalised music recommendations.",
      "Improve music discovery through advanced search and filtering.",
      "Add playlists and personalised music collections.",
      "Further optimise application performance and accessibility.",
    ],

    screenshots: [
      "/projects/lerrymusic/screenshot-1.png",
      "/projects/lerrymusic/screenshot-2.png",
    ],
  },

  {
    slug: "jersey-hub",
    title: "Lerrykay's Jersey Hub",
    category: ["Frontend", "Backend", "Full Stack"],
    description:
      "A football jersey shopping application with product management and a functional shopping cart.",
    image: "/projects/jersey-hub/cover.png",
    technologies: ["React", "Firebase"],
    liveUrl: "",
    githubUrl: "",

    overview:
      "An online shopping application focused on football jerseys.",

    problem:
      "Football jersey shoppers need a convenient way to browse products, view product information and manage their intended purchases.",

    features: [
      "Product display",
      "Product information",
      "Shopping cart",
      "Product availability and quantity management",
    ],

    contribution:
      "Developed the application using React and Firebase, working on the product interface and shopping cart functionality.",

    challenges: [
      "Managing product information and shopping cart state.",
      "Integrating Firebase into the application.",
    ],

    lessons: [
      "Improved my understanding of React component development.",
      "Gained practical experience working with Firebase.",
      "Learned how to manage shopping cart functionality.",
    ],

    futureImprovements: [
      "Integrate secure online payment functionality.",
      "Improve product search and filtering.",
      "Introduce user accounts and order tracking.",
    ],

    screenshots: [],
  },

  {
    slug: "automated-billing-trolley",
    title: "Design and Implementation of an Automatic Billing Trolley",
    category: ["Engineering"],
    description:
      "An embedded systems project integrating RFID-based product identification, weight monitoring and automated checkout.",

    image: "/projects/automated-billing-trolley/cover.png",

    technologies: [
      "ESP32-S3",
      "RFID",
      "Embedded Systems",
      "Arduino C/C++",
      "Load Cell",
      "LCD",
      "Servo Motor",
    ],

    liveUrl: "",
    githubUrl: "",

    overview:
      "An automated shopping trolley designed to improve the retail shopping experience through product identification, real-time price tracking, weight monitoring and self-checkout functionality.",

    problem:
      "Traditional shopping checkout processes can involve delays and manual errors. The project explored an automated trolley system designed to improve shopping efficiency and provide customers with a more convenient checkout experience.",

    features: [
      "RFID-based product identification",
      "Real-time product information and price display",
      "Weight monitoring using a load cell",
      "Buzzer alerts for weight discrepancies",
      "RFID-based payment authentication",
      "Servo-controlled packing compartment",
      "ESP32-S3-based system control",
    ],

    contribution:
      "My personal contribution focused on hardware assembly, participating in the physical assembly and integration of electronic components into the automated shopping trolley prototype.",

    challenges: [
      "Integrating the different electronic components into the trolley prototype.",
      "Working with the physical arrangement of the hardware components.",
    ],

    lessons: [
      "Gained practical exposure to embedded systems hardware.",
      "Improved my understanding of electronic component integration.",
      "Developed a better appreciation of how hardware components work together in an automated system.",
    ],

    futureImprovements: [
      "Improve the trolley's hardware design and portability.",
      "Introduce a more advanced payment integration system.",
      "Improve product database management.",
      "Explore wireless monitoring and management capabilities.",
    ],

    screenshots: [
      "/projects/automated-billing-trolley/prototype-11.png",
      "/projects/automated-billing-trolley/prototype-22.png",
    ],
  },
];