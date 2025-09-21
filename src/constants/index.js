const navLinks = [
  {
    name: "About",
    link: "#about",
  },
  {
    name: "skills",
    link: "#skills",
  },
  {
    name: "Portfolio",
    link: "#portfolio",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 1, suffix: "+", label: "Years of Experience" },
  // { value: 200, suffix: "+", label: "Satisfied Clients" },
  { value: 3, suffix: "+", label: "Completed Projects" },
  // { value: 90, suffix: "%", label: "Client Retention Rate" },
];

//   {
//     imgPath: "/images/logos/company-logo-1.png",
//   },
//   {
//     imgPath: "/images/logos/company-logo-2.png",
//   },
//   {
//     imgPath: "/images/logos/company-logo-3.png",
//   },
//   {
//     imgPath: "/images/logos/company-logo-4.png",
//   },
//   {
//     imgPath: "/images/logos/company-logo-5.png",
//   },
//   {
//     imgPath: "/images/logos/company-logo-6.png",
//   },
//   {
//     imgPath: "/images/logos/company-logo-7.png",
//   },
//   {
//     imgPath: "/images/logos/company-logo-8.png",
//   },
//   {
//     imgPath: "/images/logos/company-logo-9.png",
//   },
//   {
//     imgPath: "/images/logos/company-logo-10.png",
//   },
//   {
//     imgPath: "/images/logos/company-logo-11.png",
//   },
// ];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "Frontend Developer",
    imgPath: "/images/logos/react.png",
  },

  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg", // might remove it later , just want to check something.
  },
];

const techStackIcons = [
  {
    name: "Frontend Developer (React.js)",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer (Node.js & Express)",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "3D & Interactive Web (Three.js)",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Collaboration & Version Control (Git)",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const about = [
  {
    desc: `Hi, I’m Benjamin Destiny Bright, a passionate full stack Developer and Tech Enthusiast. I love turning ideas into interactive digital experiences that solve real problems and inspire people. With skills in JavaScript, React, Node.js, MongoDB, and modern web tools, I create projects that combine functionality with creativity.
    Beyond coding, I’m driven by curiosity — always learning, exploring new technologies, and finding ways to innovate. My goal is to build solutions that not only work but also make an impact in the tech space globally.
    When I’m not coding, you’ll find me improving my design skills, reading about emerging technologies, or creating content to inspire others in tech.
    
    ✨ “Technology isn’t just about tools; it’s about shaping the future — one project at a time.”.`,
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

// constants/index.js
export const projects = [
  {
    title: "Amazon Clone",
    desc: "Built with HTML, CSS & JavaScript. A user-friendly ecommerce experience.",
    img: "/images/Screenshot (133).png",
    live: "https://your-amazon-demo.netlify.app", // replace if deployed (not deployed yet)
    github: "https://github.com/benjamindestiny/amazon-clone",
  },
  {
    title: "Weather Application", 
    desc: ".",
    img: "/images/Screenshot (121).png",
    live: "https://your-todo-demo.netlify.app",
    github: "https://github.com/benjamindestiny/weather", // i will import the real url.
  },
  {
    title: "Quotes Generator",
    desc: "Generates random quotes with clean UI & motivational design.",
    img: "/images/Screenshot (134).png",
    live: "https://your-quotes-demo.netlify.app",
    github: "https://github.com/benjamindestiny/quotes-generator",
  },
  {
    title: "Tic-Tac-Toe",
    desc: "A fun 2-player game built with vanilla JavaScript.",
    img: "/images/Screenshot (135).png",
    live: "https://your-tictactoe-demo.netlify.app",
    github: "https://github.com/benjamindestiny/tic-tac-toe",
  },
];



export {
  words,
  abilities,
  counterItems,
  about,
  expLogos,
  techStackIcons,
  techStackImgs,
  navLinks,
};
