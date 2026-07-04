export const siteConfig = {
  name: "Somya Gautam",
  role: "Software Engineer",
  email: "somyagautam02@gmail.com",
  github: "https://github.com/SomyaGautam02",
  linkedin: "https://www.linkedin.com/in/somya-gautam/",

  about: {
    status: "Open to Opportunities",
    headline: "Frontend Specialist | JavaScript | React JS | React Native",
    description: "I craft <strong class=\"text-foreground font-semibold\">premium web & mobile apps</strong>, shaping impactful features with a strong focus on high-fidelity <strong class=\"text-foreground font-semibold\">UI/UX</strong>. Currently engineering user-centric digital experiences at <strong class=\"text-foreground font-semibold\">FUDR</strong>.",
    whatIDo: [
      { title: "Full Stack Development:", desc: "Specialized in the MERN stack, taking products from concept to production." },
      { title: "Mobile Architecture:", desc: "Building white-label mobile applications for enterprise clients." },
      { title: "Data Visualization:", desc: "Transforming raw data into actionable insights using Chart.js and React Table." }
    ]
  },

  cvLink: "/resume.pdf",

  education: [
    {
      degree: "BTech (CSE)",
      institution: "JK Lakshmipat University, Rajasthan",
      period: "2020 - 2024",
      score: "8 CGPA"
    },
    {
      degree: "High School",
      institution: "Sir Padampat Singhania School, Rajasthan",
      period: "2020"
    }
  ],

  interests: [
    { title: "Automobiles", note: "Chasing horizons & engineering marvels", icon: "car", color: "red" },
    { title: "Tech", note: "Fascinated by silicon and solder", icon: "cpu", color: "blue" },
    { title: "Markets", note: "Analyzing trends & investments", icon: "trendingUp", color: "emerald" },
    { title: "Kicks", note: "Building a curated sneaker rotation", icon: "footprints", color: "orange" },
    { title: "V-Worlds", note: "Immersive gaming & virtual adventures", icon: "gamepad", color: "purple" }
  ],

  arsenal: {
    languages: [
      { name: "JavaScript", icon: "fileCode" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React.js", icon: "react" },
      { name: "React Native", icon: "smartphone" },
      { name: "Node.js", icon: "server" },
      { name: "HTML5", icon: "code" },
      { name: "CSS3", icon: "paintbrush" },
      { name: "Python", icon: "terminal" },
      { name: "C++", icon: "database" }
    ],
    ecosystem: [
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "send" },
      { name: "VS Code", icon: "monitor" },
      { name: "Expo", icon: "box" },
      { name: "Canva", icon: "penTool" }
    ],
    methodology: [
      { name: "Agile", icon: "activity" },
      { name: "JIRA", icon: "kanban" },
      { name: "Product", icon: "target" },
      { name: "UI/UX", icon: "penTool" },
      { name: "AI Dev", icon: "bot" }
    ]
  },

  experience: [
    {
      company: "FUDR (December Technologies Pvt. Ltd)",
      location: "Onsite - Jaipur",
      roles: [
        {
          title: "Software Engineer 1",
          period: "July 2024 - Present",
          responsibilities: [
            "Engineered merchant dashboards reducing operational overhead by 40% via automated workflows.",
            "Architected a scalable Marketing Hub with automated segmentation and notification engines.",
            "Transformed raw sales data into real-time visual insights using Chart.js and React Table.",
            "Led React Native mobile development, deploying high-retention white-label apps for enterprise clients."
          ]
        },
        {
          title: "Software Engineer Intern",
          period: "Jan 2024 - June 2024",
          responsibilities: [
            "Delivered critical delivery and feedback modules from concept to production.",
            "Resolved production bugs and optimized SaaS dashboard stability for improved UX."
          ]
        }
      ]
    },
    {
      company: "DeepKlarity",
      location: "Remote",
      roles: [
        {
          title: "Data Engineer",
          period: "June 2022 - July 2022",
          responsibilities: [
            "Optimized data extraction scripts using Python/Selenium for high-accuracy web scraping.",
            "Published curated datasets to Hugging Face after performing Pandas-based data transformations."
          ]
        }
      ]
    }
  ],

  projects: [
    { 
      title: "BudgetVue", 
      subtitle: "Personal Finance Manager",
      quote: "Empowering users with actionable financial insights. 💰",
      desc: "Developed a responsive full-stack application using the MERN Stack. Enabled users to manage budgets and track expenses in real-time, integrating interactive data visualization components via Chart.js for dynamic expense graphs.",
      tech: ["MongoDB", "Express", "React", "Node.js", "Chart.js"],
      github: "https://github.com/SomyaGautam02/BudgetVue",
      image: "/projects/budgetvue.png"
    },
    { 
      title: "PlaceDoor", 
      subtitle: "Campus Placement Portal",
      quote: "Streamlining the hiring lifecycle automatically. 🚀",
      desc: "Architected a centralized recruitment platform using React.js and Node.js. Implemented a robust backend to manage job postings and advanced application filtering, significantly reducing manual data processing time for placement cells.",
      tech: ["React.js", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/SomyaGautam02/PlaceDoor",
      image: "/projects/placedoor.png"
    },
    { 
      title: "Cineverse", 
      subtitle: "Movie Discovery Engine",
      quote: "Centralized platform to discover your next favorite film. 🍿",
      desc: "A React project that allows users to explore information about top-rated, popular, and upcoming movies. Uses the TMDB API to showcase the highest-rated films based on user reviews and trending releases.",
      tech: ["React.js", "Tailwind CSS", "TMDB API"],
      github: "https://github.com/SomyaGautam02/Cineverse",
      image: "/projects/cineverse.png"
    },
    { 
      title: "Sportsverse", 
      subtitle: "Sports Management Platform",
      quote: "Connecting enthusiasts through a centralized hub. ⚽",
      desc: "A comprehensive platform to manage and explore various sports activities including Football, Basketball, Volleyball, Cricket, Chess, and Table Tennis with an admin dashboard.",
      tech: ["React.js", "Node.js", "MongoDB"],
      github: "https://github.com/SomyaGautam02/Sportsverse",
      image: "/projects/sportsverse.png"
    }
  ],
  footer: {
    quote: "Building the future, one line of code at a time."
  }
};
