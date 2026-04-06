// src/config/portConfig.js
export const portfolioData = {
  // ===== PERSONAL INFO =====
  name: "Aimee Clarisse Apines",
  title: "ITPC 4 Student",
  email: "apinesaimss@gmail.com",
  
  // ===== COLORS =====
  colors: {
    primary: "#white",    // white
    secondary: "#007BA7",  // Gold
    dark: "#333",
    light: "#f4f4f4"
  },
    // ===== BACKGROUND SETTINGS =====
  background: {
    image: './teal.jpg',
    overlay: 'rgba(0, 0, 0, 0.5)', // Dark overlay (0 = transparent, 1 = solid black)
    attachment: 'fixed', // 'fixed' or 'scroll'
    textColor: 'white', // Text color for better contrast
  },
  // ===== HOME SECTION =====
  home: {
    greeting: "Hi, I'm",
    subtitle: "Student of Western Institute of Technology",
  },
  
  // ===== ABOUT SECTION =====
  about: {
    title: "About Me",
    bio: "I’m a student exploring tech and figuring out where I fit best. I’ve built some web projects, but I’m more interested in networking and how systems work behind the scenes. Still learning, still improving—just taking it one step at a time. \n \nOutside of tech, I enjoy playing games, reading, and watching movies!",
    skills: ["React", "Javascript", "HTML/CSS", "Node.js", "C++","Python","SQL","PHP", "Java"],
     carouselImages: [
      "./rct.png", 
      "./html.png",
      "./node.png",
      "./c++.svg",
      "./py.webp",
      "./sql.png",
      "./php.png",
      "./java.webp",
    ]
  },
  
  // ===== PORTFOLIO SECTION =====
  portfolio: {
    title: "Some Projects I worked on",
    projects: [
      {
        id: 1,
        name: "Freelance Invoice Generator",
        description: "Receipt generator using GUI Forms",
        technologies: ["Java", "JavaSwing"],
        image: "./invoice.png",
        link: "https://github.com/Aimss-gh/IT5-Java-Project"
      },
      {
        id: 2,
        name: "Awesome To Do",
        description: "To Do List with functioning backend",
        technologies: ["React", "MongoDB", "HTML/CSS"],
        image: "./todos.png",
        link: "https://github.com/Aimss-gh/AwesomeTodos"
      },
      {
        id: 3,
        name: "Attendance & Payroll System",
        description: "Attendance and automate salary computation",
        technologies: ["PHP","MYSQL","HTML/CSS"],
        image: "./apsys.png",
        link: "https://github.com/Aimss-gh/A-P-System---ITPC2"
      },
      {
        id: 4,
        name: "Urban Tastebuds",
        description: "A restaurant-style e-commerce website where users can browse food items, add them to a cart, and place orders.",
        technologies: ["HTML","CSS"],
        image: "./urban.png",
        link: "https://github.com/arcenojp/ITPE-Project-Online-Shop"
      },
      {
        id: 5,
        name: "LaunTrack",
        description: "An app where you can track the status of your laundry from wash to ready",
        technologies: ["HTML/CSS","React","MongoDB","NodeJS","ExpressJS"],
        image:"./launt.svg"
      },
    ]
  },
  
  // ===== CONTACT SECTION =====
  contact: {
    title: "Contact me here!",
    message: "Here are all my public socials",
     socialLinks: [
      { platform: "github", url: "https://github.com/Aimss-gh", color: "#121212" },
      { platform: "facebook", url: "https://www.facebook.com/aimee.apines/", color: "#1877f2" },
      { platform: "instagram", url: "http://instagram.com/aimclrss/", color: "#e4405f" }
    ]
  }
};