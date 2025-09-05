import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLeetcode,
  IconBrandLinkedin,
} from '@tabler/icons-react';

import tech from './aassest/tech.jpg';
import agm from './aassest/techni.png';
import curr from './aassest/curr.jpg';
import link from './aassest/link.jpg';
import acc from './aassest/accio.png';

const Info = {
  name: 'Jay Gupta',
  stack: [
    'Software Engineer',
    'Full Stack Developer',
    'Front End Developer',
    'Competitive Programmer',
    'Freelancer',
    'Open Source Contributor',
  ],
  bio: 'Hi, I’m a skilled Full Stack Developer with expertise in the MERN stack (MongoDB, Express.js, React.js, Node.js), along with hands-on experience in Next.js. I specialize in building responsive, high-performance web applications using modern frameworks like React and Next.js, paired with scalable backend services in Node.js. My cross-technology proficiency enables me to craft end-to-end solutions with clean code, seamless integration, and optimal performance...',
};

const ProjectInfo = [
  {
    title: 'Nidham Consultancy LLC',
    desc: 'The project involved delivering customized IT consultancy and cybersecurity solutions to businesses, enabling them to effectively navigate digital transformation and enhance their technological capabilities. As a Full Stack Developer, I played a key role in developing flexible, high-performance applications using Next.js, PostgreSQL, and SCSS. My focus was on optimizing security and performance to ensure robust, scalable solutions. Through my work, I was able to improve system reliability for clients, reducing downtime by 20%, while also boosting overall user satisfaction by enhancing site functionality and interface speed.',
    image: 'nidham.png',
    live: true,
    technologies: ['Next.Js', 'SCSS', 'JavaScript', 'PostSQL'],
    link: 'https://nidham.us/',
    github: 'https://github.com/ABHILASH-KUMAR-MEHTA',
  },
  {
    title: 'Eclipse Media Group',
    desc: 'The project focused on delivering digital solutions, including websites, apps, signage, and bespoke gifts, to help clients enhance their brand identity and effectively expand their market reach. I engineered web applications using Next.js, PostgreSQL, and SCSS, with a focus on optimizing performance to boost website engagement. One key achievement was reducing load times from 4 to under 2 seconds, significantly improving user experience. This initiative led to a 25% increase in website traffic and a 15% growth in user interaction on key brand touchpoints, enhancing client brand visibility and overall engagement.',
    image: 'elici.png',
    live: true,
    technologies: ['Next.Js', 'SCSS', 'JavaScript', 'Context API'],
    link: 'https://eclipsemediaqa.com/',
    github: 'https://github.com/ABHILASH-KUMAR-MEHTA',
  },
  {
    title: 'First Class Yacht',
    desc: 'The website offers a platform for discovering and renting luxury yachts, alongside exclusive experiences tailored to elevate the user’s lifestyle. It provides an elegant and user-friendly interface where users can explore high-end yacht options and personalized services, perfect for creating memorable, luxurious experiences. This initiative aims to enhance customer access to premium yachts and services, ensuring seamless navigation and exceptional user engagement, ultimately fostering a refined and premium brand presence in the market.',
    image: 'yacht.png',
    live: true,
    technologies: ['Next.Js', 'SCSS', 'JavaScript', 'Context API'],
    link: 'https://rentayachtdubai.ae/',
    github: 'https://github.com/ABHILASH-KUMAR-MEHTA',
  },
  {
    title: 'Poetic Fashion',
    desc: 'Shree Padmaprabhu Textiles, established in 2012 in the heritage area of Ahmedabad, operates from a 100+ year-old “Haveli” that reflects our deep-rooted cultural values. Renowned for our brands **Piyani** and **Poetic**, we specialize in premium sarees, salwar suits, kurtis, and readymade ethnic wear. Our e-commerce platform offers a modern, seamless experience for semi-wholesalers, boutique owners, and retailers. With secure login, membership management, and local storage for user preferences, we simplify ordering and enhance engagement. The sleek design and personalized features ensure smooth navigation and lasting customer relationships. Combining heritage and innovation, we bring tradition to your doorstep—digitally.',
    image: 'system.png',
    live: true,
    technologies: [
      'Next.Js',
      'SCSS',
      'JavaScript',
      'PostSQL',
      'Python',
      'Django',
    ],
    link: 'https://poeticfashion.in/',
    github: 'https://github.com/ABHILASH-KUMAR-MEHTA/',
  },
  {
    title: 'WildPalms Hospitality',
    desc: 'This project is a property rental and purchasing web application built using Next.js, designed to offer a seamless experience for users exploring luxury and budget-friendly accommodations. Developed for Wildpalms Hospitality—founded by Ashish Thakwani and Nikhil Gupta in 2022—the platform supports a growing portfolio of 30+ properties across Goa. Users can browse detailed property listings, save preferences via local storage, and manage inquiries or bookings through an intuitive interface. With responsive design and efficient state management, the site caters to both backpackers and affluent travelers, ensuring a smooth and personalized property discovery and booking journey.',
    image: 'Ecomm.png',
    live: true,
    technologies: [
      'Next.Js',
      'Tailwind.CSS',
      'Redux',
      'TypeScript',
      'CSS',
      'Python',
      'Django',
    ],
    link: 'https://wildpalms.in/',
    github: 'https://github.com/ABHILASH-KUMAR-MEHTA/nextjs_e-comm..',
  },
  {
    title: 'MediCare E-comm App',
    desc: 'Medicine E-Commerce website is a full-stack application built with the MERN stack (MongoDB, Express.js, React, Node.js). It offers a seamless platform for purchasing medicines online. Users can browse through a wide range of products with advanced filters for categories, brands, price range, and more, enabling easy product discovery. The site includes secure login and signup pages for user authentication and account management. The responsive design ensures a smooth shopping experience across all devices, with real-time data handling and a user-friendly interface to make online purchases quick and reliable.',
    image: 'medi.png',
    live: true,
    technologies: ['React', 'Redux', 'MongoDB', 'Node JS', 'Express JS'],
    link: 'https://medicare-front-end-ten.vercel.app/',
    github:
      'https://github.com/ABHILASH-KUMAR-MEHTA/MediCare-E-Commerce-Website',
  },
  {
    title: 'Quiz web application',
    desc: 'This Quiz Web Application is built using React JS, JavaScript, Context API, and Bootstrap, offering a comprehensive platform for conducting timed quizzes. The app features a registration and login system for user authentication, followed by a description page that provides details about the exam type, duration, and number of questions. The quiz page includes a real-time timer to track progress, and after submission, users are directed to a submit page that shows how many questions were attempted and left unanswered. The design is responsive and user-friendly, making it accessible across devices.',
    image: 'quiz.png',
    live: true,
    technologies: ['React', 'Context API', 'JavaScript', 'BootSttrap'],
    link: 'https://quiz-web-application-abhilash-kumar-mehtas-projects.vercel.app/',
    github: 'https://github.com/ABHILASH-KUMAR-MEHTA/Quiz-web-application',
  },

  {
    title: 'Ekart E-commerce',
    desc: 'Service-Based Web Application is a full-stack project built with the MERN stack (MongoDB, Express.js, React.js, and Node.js). The app includes essential pages such as Home, About, Contact Us, Services, Registration, and Login. The Home and Services pages feature dynamic content, while the Contact Us page includes a functional form for user inquiries. For user authentication, the app implements secure login and registration using JWT or Passport.js. The React front-end ensures a responsive and smooth user experience, while the Node.js and Express.js back-end efficiently handles API requests and stores data in MongoDB.',
    image: 'Ekart.png',
    live: true,
    technologies: ['React', 'Redux', 'MongoDB', 'Tailwind CSS', 'Java'],
    link: 'https://e-kart-livid.vercel.app/',
    github: 'https://github.com/ABHILASH-KUMAR-MEHTA/EKart',
  },

  {
    title: 'Sign Guide',
    desc: 'A Sign Language Recognition System is developed to translate sign language gestures into text or spoken language, fostering communication between sign language users and non-users. This system enhances accessibility and inclusivity by leveraging Python, Django, JavaScript, Bootstrap, HTML, and CSS for the web interface, while utilizing advanced computer vision techniques like YOLO for real-time gesture detection and CNNs for accurate recognition of hand signs. By processing hand gestures captured via a camera, the system translates them into text or speech, creating a seamless communication bridge.',
    image: 'signn.jpg',
    live: true,
    technologies: [
      'HTML',
      'CSS',
      'BootStrap',
      'JavaScript',
      'Python',
      'Django',
      'YOLO',
      'CNN',
    ],
    link: 'https://portfolio-abhilash-kumar-mehtas-projects.vercel.app/',
    github:
      'https://github.com/ABHILASH-KUMAR-MEHTA/Sign-Gude-For-Disable-Person',
  },
];

const SkillInfo = [
  {
    title: 'Frontend',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React JS',
      'Redux',
      'Tailwind CSS',
      'Material UI',
      'Bootstrap',
      'Next.Js',
    ],
  },
  {
    title: 'Backend',
    skills: [
      'Node JS',
      'Express JS',
      'MySQL',
      'MongoDB',
      'Firebase',
      'PostgresSQL',
    ],
  },
  {
    title: 'Languages',
    skills: ['C', 'C++', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Tools',
    skills: [
      'Git',
      'Github',
      'VS Code',
      'Postman',
      'MongoDB Compass',
    ],
  },
];
const socialLinks = [
  { link: 'https://github.com/Jaygupta23', icon: IconBrandGithub },
  {
    link: 'https://www.linkedin.com/in/jay-gupta-6680b9218/',
    icon: IconBrandLinkedin,
  },
  {
    link: 'https://www.instagram.com/the_perfect_boy_lve/profilecard/?igsh=MW5yMWVjMzhjMzltMQ==',
    icon: IconBrandInstagram,
  },
  {
    link: 'https://leetcode.com/u/Jaygupta63/',
    icon: IconBrandLeetcode,
  },
];

const EducationInfo = [
  {
    image: `${acc}`,
    role: 'Accio-Job, Noida',
    company: 'MERN- Full Stack Development Course',
    date: '2024 - 2025',
    desc: ' I am currently enrolled in the Full Stack Web Development (MERN Stack) program at AccioJob, where I’m learning to build modern, scalable web applications using technologies like MongoDB, Express.js, React.js, and Node.js. The course also emphasizes Data Structures & Algorithms (DSA), system design, and real-world project development, helping me strengthen both my frontend and backend skills. This journey is enhancing my ability to solve problems efficiently and build end-to-end applications with industry best practices. ',
  },
  {
    image: 'college.png',
    role: 'Dr.A.P.J.Abdul Kalam Technical University,Lucknow',
    company: 'Bechalore of Technology',
    date: 'August 2020 - August 2024',
    desc: 'I recently completed my B.Tech in Computer Science and Engineering (2020-2024) from Dr. A.P.J. Abdul Kalam Technical University, Lucknow, with a C.G.P.A of 7.2. Proficient in programming and software development, seeking to leverage skills in a dynamic IT role.',
  },
  {
    image: 'school.png',
    role: 'Jim CorBett Public School, Agra',
    company: 'Intermediate',
    date: '2019 - 2020',
    desc: ' I have completed my intermediate from the Central Board of Secondary Education Board, in 2020 with 74% from Jim Corbett Public School, Agra. ',
  },
];

const CourseInfo = [
  {
    image: `${link}`, // Replace `curr` with the correct image import or path
    role: 'Software Development Certificate',
    company: 'Microsoft and LinkedIn',
    date: 'January 29, 2025',
    desc: 'Successfully completed the Career Essentials in Software Development learning path by Microsoft and LinkedIn! 🚀 This course provided a strong foundation in Programming and Software Development, covering essential modern practices. It was both insightful and empowering. Thanks to Microsoft and LinkedIn for this valuable opportunity! 🙌',
    certificateLink:
      'https://www.linkedin.com/posts/abhilash-kumar-mehta-201547233_certificate-of-completion-activity-7286973624098439168-5ETT?utm_source=share&utm_medium=member_desktop&rcm=ACoAADpHYGEBM4nHm5w_TzlTiXDgzP6OOMztuEY', // Replace with actual link
    skills: [
      'Programming Fundamentals',
      'Object-Oriented Programming (OOP)',
      'Software Development Lifecycle (SDLC)',
      'Version Control with Git/GitHub',
      'Debugging & Problem Solving',
      'Collaboration & Communication',
      'Time Management & Productivity',
    ],
  },
  {
    image: `${link}`, // Replace `curr` with the correct image import or path
    role: 'Generative AI Certificate',
    company: 'Microsoft and LinkedIn',
    date: 'January 7, 2025',
    desc: 'I’m thrilled to share that I’ve completed the “Career Essentials in Generative AI” learning path, offered by Microsoft and LinkedIn, with an 84% score! 🚀. This course provided valuable insights into the rapidly evolving field of generative AI, covering its applications, potential, and impact on the future of work. It deepened my understanding of how AI tools are shaping industries and preparing professionals for tomorrow’s challenges.',
    certificateLink:
      'https://www.linkedin.com/posts/abhilash-kumar-mehta-201547233_certificate-of-completion-activity-7282425413119721475-2ow6?utm_source=share&utm_medium=member_desktop&rcm=ACoAADpHYGEBM4nHm5w_TzlTiXDgzP6OOMztuEY', // Replace with actual link
    skills: [
      'Generative AI Fundamentals',
      'Applications of Generative AI in the Workplace',
      'Ethical Considerations in AI',
      'Prompt Engineering Basics',
      'Understanding Tools like ChatGPT & DALL·E',
      'AI-Driven Productivity Enhancement',
      'Future Trends in Artificial Intelligence',
    ],
  },
  {
    image: `${link}`, // Replace `curr` with the correct image import or path
    role: 'Cybersecurity Certificate',
    company: 'Microsoft and LinkedIn',
    date: 'December 27, 2024',
    desc: 'Just completed the “Career Essentials in Cybersecurity” learning path by Microsoft and LinkedIn! 🎉 This journey helped me build a strong foundation in cybersecurity principles — from threat and vulnerability management to information security awareness and risk mitigation. The course was insightful and essential for anyone looking to explore the cybersecurity domain. 💡 Big thanks to Microsoft and LinkedIn for providing this impactful resource! 🙌',
    certificateLink:
      'https://www.linkedin.com/posts/abhilash-kumar-mehta-201547233_certificate-of-completion-activity-7284198287987879936-xndn?utm_source=share&utm_medium=member_desktop&rcm=ACoAADpHYGEBM4nHm5w_TzlTiXDgzP6OOMztuEY', // Replace with actual link
    skills: [
      'Cybersecurity Fundamentals',
      'Threat and Vulnerability Management',
      'Information Security Awareness',
      'Security Best Practices',
      'Cyber Risk Management',
      'Digital Safety & Identity Protection',
      'Cybersecurity Career Path Insights',
    ],
  },
];

const ExperienceInfo = [
  {
    image: `${curr}`,
    role: 'Full Stack Developer',
    company: 'Nexeor Creative Technologies',
    date: 'October 2024 - Present ',
    desc: 'I developed 5+ interactive web applications using React.js and Next.js, ensuring responsiveness and integrating scalable RESTful APIs with Node.js, Express.js, and MongoDB. I collaborated with cross-functional teams to implement innovative features, optimize performance, and strengthen security with JWT for authentication. Additionally, I conducted unit and integration testing with Jest and Postman, improving application performance by 20%.',
    skills: [
      'JavaScript',
      'TypeScript',
      'Tailwind',
      'React.JS',
      'Next.js',
      'Redux',
      'API Handling',
      'MongoDB',
      'PostgreSQL',
      'Node.JS',
      'Express.JS',
    ],
  },
  {
    image: `${agm}`,
    role: 'Front End Developer ',
    company: 'Agrim Technosoft Pvt.Ltd',
    date: 'August 2024 - September 2024',
    desc: ' As a Fresher Web Developer at Agrim Technosoft Pvt.Ltd.,I was working with senior developers to enhance my full stack skills and improve my communication, technical and teamwork skills. This allowed me to create attractive and responsive design with better data handling and expand my skills.',
    skills: [
      'JavaScript',
      'TypeScript',
      'Tailwind',
      'React.JS',
      'Redux',
      'API Handling',
      'MongoDB',
    ],
  },
];

const Slugs = [
  'typescript',
  'spring',
  'javascript',
  'dart',
  'java',
  'react',
  'angular',
  'flutter',
  'android',
  'html5',
  'css3',
  'springboot',
  'mongodb',
  'selenium',
  'nodedotjs',
  'express',
  'nextdotjs',
  'prisma',
  'mysql',
  'amazonaws',
  'postgresql',
  'firebase',
  'nginx',
  'vercel',
  'testinglibrary',
  'jest',
  'cypress',
  'docker',
  'git',
  'jira',
  'github',
  'gitlab',
  'visualstudiocode',
  'androidstudio',
  'sonarqube',
  'figma',
];

export {
  Info,
  ProjectInfo,
  socialLinks,
  SkillInfo,
  ExperienceInfo,
  Slugs,
  EducationInfo,
  CourseInfo,
};