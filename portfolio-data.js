// portfolio-data.js
const portfolioData = {
  personalInfo: {
    name: "Sahil Pagar",
    title: "AI & Data Science Specialist",
    subtitles: [
      "Artificial Intelligence & Data Science Student",
      "Machine Learning Enthusiast",
      "Data Analyst & Visualization Expert",
      "Full-Stack Web Developer"
    ],
    summary: "Analytical and results-driven B.E. graduate in Artificial Intelligence and Data Science with strong knowledge of Machine Learning, Python, Data Analysis, Power BI, and Excel. Skilled in building data-driven solutions, creating interactive dashboards, and solving real-world problems using AI and analytics. Passionate about leveraging technology to develop scalable and impactful solutions.",
    location: "Kalyan, Thane, India",
    email: "sahilpagar38@gmail.com",
    phone: "+91 9930211816",
    github: "https://github.com/sahilpagar",
    linkedin: "https://www.linkedin.com/in/sahilpagar",
    resumeUrl: "resume.pdf" // Can be printed directly from browser or pointing to a self-generated resume PDF
  },
  skills: [
    {
      category: "Languages",
      items: [
        { name: "Python", iconClass: "devicon-python-plain colored" },
        { name: "Java", iconClass: "devicon-java-plain colored" },
        { name: "C", iconClass: "devicon-c-plain colored" }
      ]
    },
    {
      category: "Libraries & ML Tools",
      items: [
        { name: "Pandas", iconClass: "devicon-pandas-plain colored" },
        { name: "NumPy", iconClass: "devicon-numpy-plain colored" },
        { name: "Scikit-Learn", iconClass: "devicon-scikit-learn-plain colored" },
        { name: "Matplotlib", iconClass: "devicon-matplotlib-plain colored" },
        { name: "OpenCV", iconClass: "devicon-opencv-plain colored" }
      ]
    },
    {
      category: "Web & Databases",
      items: [
        { name: "HTML5", iconClass: "devicon-html5-plain colored" },
        { name: "CSS3", iconClass: "devicon-css3-plain colored" },
        { name: "JavaScript", iconClass: "devicon-javascript-plain colored" },
        { name: "MySQL", iconClass: "devicon-mysql-plain colored" },
        { name: "Power BI", iconClass: "fa-solid fa-chart-line" } // Fallback to FontAwesome chart icon
      ]
    },
    {
      category: "Tools & Version Control",
      items: [
        { name: "Git", iconClass: "devicon-git-plain colored" },
        { name: "GitHub", iconClass: "devicon-github-original" }
      ]
    }
  ],
  projects: [
    {
      title: "E-Commerce Sales Prediction",
      description: "Built a machine learning model to forecast product sales using historical datasets. Applied regression and time-series techniques to identify patterns and trends, enabling data-driven business decisions. Performed data preprocessing and feature engineering, and visualized insights with Power BI and Excel dashboards.",
      github: "https://github.com/sahilpagar/ecommerce-sales-prediction",
      tags: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Power BI", "Excel"]
    },
    {
      title: "Travel Management System",
      description: "Developed a full-stack system to manage bookings for flights, hotels, and transport. Designed an intuitive interface to streamline itinerary planning and document handling. Integrated database management for secure storage and quick retrieval, and implemented responsive design with real-time status updates.",
      github: "https://github.com/sahilpagar/travel-management-system",
      tags: ["HTML", "CSS", "JavaScript", "MySQL", "Full-Stack"]
    },
    {
      title: "Braille Language Converter",
      description: "Developed an assistive translation tool that converts text into Braille for visually impaired users. Implemented efficient character mapping algorithms for real-time translation, focusing on accessibility, inclusive design, optimized text processing, and a simple, user-friendly interface.",
      github: "https://github.com/sahilpagar/braille-converter",
      tags: ["Python", "OpenCV", "Algorithms", "Accessibility"]
    }
  ],
  certifications: [
    {
      title: "Data Science Internship",
      issuer: "Codesoft",
      iconClass: "fa-solid fa-laptop-code"
    },
    {
      title: "Developer & Technology Job Simulation",
      issuer: "Accenture (Forage)",
      iconClass: "fa-solid fa-briefcase"
    },
    {
      title: "Docker for Java Developers",
      issuer: "Udemy",
      iconClass: "fa-brands fa-docker"
    },
    {
      title: "Git for Beginners",
      issuer: "Udemy",
      iconClass: "fa-brands fa-git-alt"
    }
  ],
  education: [
    {
      degree: "B.E. Artificial Intelligence & Data Science",
      school: "Konkan Gyanpeeth College of Engineering",
      duration: "2022 – 2026",
      details: "CGPA: 7.84, Aggregate: 69.47%"
    },
    {
      degree: "Senior Secondary (PCMB)",
      school: "Sonawane College of Science, Commerce and Arts",
      duration: "2020 – 2022",
      details: "Score: 60%"
    }
  ],
  achievements: [
    {
      title: "2nd Rank in Painting & Portrait Competition",
      period: "2022 – 2023",
      description: "Awarded second place in college portrait and painting, demonstrating artistic talent, visual precision, and creative expression alongside engineering expertise."
    }
  ],
  languages: ["English", "Hindi", "Marathi"]
};

// Export if running in a modular context, otherwise bind to window
if (typeof module !== 'undefined' && module.exports) {
  module.exports = portfolioData;
} else {
  window.portfolioData = portfolioData;
}
