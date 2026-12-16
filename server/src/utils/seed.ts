import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Experience } from '../models/Experience.js';
import { Profile } from '../models/Profile.js';

export const seedDatabase = async (): Promise<void> => {
  const profileCount = await Profile.countDocuments();
  if (profileCount > 0) {
    const existing = await Profile.findOne();
    if (existing) {
      let dirty = false;
      if (existing.name === 'Aryan Paghdal') {
        existing.name = 'Aryan Paghadal';
        dirty = true;
      }
      if (existing.linkedinUrl?.includes('aryan-paghdal-299b00337')) {
        existing.linkedinUrl = 'https://www.linkedin.com/in/aryan-paghadal-299b00337/';
        dirty = true;
      }
      if (existing.stats?.some((s) => s.value === '86.4%' || s.label === 'BCA Score')) {
        existing.stats = existing.stats.map((s) =>
          s.value === '86.4%' || s.label === 'BCA Score'
            ? { value: 'BCA', label: 'Completed 2025', icon: 'award' }
            : s
        );
        dirty = true;
      }
      if (existing.education?.some((e) => e.detail?.includes('86.4'))) {
        existing.education = existing.education.map((e) =>
          e.detail?.includes('86.4')
            ? { ...e, detail: 'Computer Applications & Software Development' }
            : e
        );
        dirty = true;
      }
      if (dirty) {
        await existing.save();
      }
    }
  }
  if (profileCount === 0) {
    await Profile.create({
      name: 'Aryan Paghadal',
      initials: 'AP',
      headline: 'Full Stack MERN Developer & MCA Student',
      roles: [
        'MERN Stack Developer',
        'React & Node.js Engineer',
        'Full Stack Builder',
        'Android & Desktop Developer',
        'AI & Cloud Enthusiast',
      ],
      tagline:
        'Master of Computer Applications (MCA) student building full-stack MERN platforms, AI-powered dashboards, and responsive digital experiences.',
      availabilityText: 'Available for internships & full-time opportunities',
      bio: [
        'I am a Master of Computer Applications (MCA) student at Veer Narmad South Gujarat University (VNSGU) with practical project experience across full-stack web development, Android application design, and desktop systems.',
        'I specialize in building end-to-end MERN stack applications (MongoDB, Express.js, React, Node.js) with JWT authentication, RESTful APIs, Tailwind CSS, and modern AI integrations.',
        'Along with my strong foundation in Java, JavaScript, Python, C, C++, PHP, and MySQL, I completed an intensive Generative AI and Cloud Computing internship with IBM SkillsBuild in association with AICTE.',
      ],
      currentFocus:
        'Architecting production-ready MERN applications, integrating Generative AI workflows, and deepening cloud computing skills.',
      email: 'aryanpaghadal3@gmail.com',
      phone: '+91 8780885454',
      location: 'Surat, Gujarat, India',
      githubUrl: 'https://github.com/aryanpaghadal03',
      linkedinUrl: 'https://www.linkedin.com/in/aryan-paghadal-299b00337/',
      twitterUrl: '',
      resumeUrl:
        'https://github.com/aryanpaghadal03/aryanpaghadal03/blob/main/Aryan_Paghdal%20Resume.pdf',
      heroTechStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'TypeScript', 'Tailwind CSS'],
      stats: [
        { value: '4+', label: 'Major Projects', icon: 'code' },
        { value: 'BCA', label: 'Completed 2025', icon: 'award' },
        { value: '15+', label: 'Technologies', icon: 'layers' },
        { value: 'IBM', label: 'Gen AI & Cloud Intern', icon: 'sparkles' },
      ],
      whatIDo: [
        {
          title: 'MERN Stack Web Apps',
          description: 'React, Node.js, Express.js, MongoDB, Tailwind CSS & JWT Auth',
          icon: 'code',
        },
        {
          title: 'AI & API Integration',
          description: 'RESTful APIs, OpenRouter AI assistants, Razorpay payments',
          icon: 'server',
        },
        {
          title: 'Android Development',
          description: 'Java, Android Studio, Firebase real-time backends',
          icon: 'smartphone',
        },
        {
          title: 'Database & Desktop',
          description: 'MongoDB, MySQL, SQLite, Firebase & C# Visual Studio apps',
          icon: 'database',
        },
      ],
      education: [
        {
          degree: 'Master of Computer Applications (MCA)',
          institution: 'Veer Narmad South Gujarat University (VNSGU)',
          period: 'Currently Pursuing',
          detail: 'Focus on Full-Stack Engineering, Databases & Cloud Computing',
        },
        {
          degree: 'Bachelor of Computer Applications (BCA)',
          institution: 'A.R. Bhatt Computer Science College (Una)',
          period: '2025',
          detail: 'Computer Applications & Software Development',
        },
        {
          degree: '10th and 12th Standard',
          institution: 'Shree Swaminarayan Gurukul Kumar Vidhyalaya (Droneshwar)',
          period: 'Completed',
          detail: 'Higher Secondary & Secondary Education',
        },
      ],
      certifications: [
        {
          title: 'IBM SkillsBuild Gen AI & Cloud Computing Internship Certificate',
          issuer: 'IBM SkillsBuild in association with AICTE',
          year: '2026',
        },
      ],
    });
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany([
      {
        title: "Friend's Brand – Clothing E-Commerce Platform",
        shortDescription:
          'Full-stack MERN fashion e-commerce store with JWT refresh-token rotation, Razorpay payments, and Admin Dashboard.',
        description:
          'Built a full-stack MERN fashion e-commerce platform featuring JWT authentication with refresh-token rotation, multi-filter product catalog with color/size variant stock tracking, guest-to-user cart merging, coupon and GST checkout with atomic inventory deduction, Razorpay payment verification, and a role-protected Admin Dashboard for managing products, inventory, orders, reviews, and coupons.',
        technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'JWT'],
        category: 'web',
        githubUrl: 'https://github.com/aryanpaghadal03/Friend-s-Brand',
        liveUrl: 'https://friends-brand-store.vercel.app',
        imageUrl: '/projects/friends-brand.svg',
        featured: true,
        order: 1,
        isOngoing: false,
      },
      {
        title: 'InsightAI – AI Business Intelligence Dashboard',
        shortDescription:
          'MERN business intelligence platform with OpenRouter AI Business Assistant and end-to-end CRUD analytics.',
        description:
          'Developed a full-stack business intelligence dashboard to manage and analyze products, customers, inventory, and expenses. Implemented JWT-based authentication, protected routes, and REST APIs for end-to-end CRUD operations. Integrated an AI-powered Business Assistant using OpenRouter API to generate actionable business insights and recommendations.',
        technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'OpenRouter API'],
        category: 'web',
        githubUrl: 'https://github.com/aryanpaghadal03',
        liveUrl: 'https://insightai-project-delta.vercel.app',
        imageUrl: '/projects/insightai.svg',
        featured: true,
        order: 2,
        isOngoing: false,
      },
      {
        title: 'Flare – Android Social Media Application',
        shortDescription:
          'Twitter-inspired Android social app built with Java, Android Studio, and Firebase real-time backend.',
        description:
          'Built an Android-based social media application inspired by Twitter allowing users to share opinions, browse posts, and interact. Integrated Firebase for user data storage, real-time backend functionality, and post engagement features like likes and interactions.',
        technologies: ['Java', 'Android Studio', 'Firebase'],
        category: 'mobile',
        githubUrl: 'https://github.com/aryanpaghadal03',
        liveUrl: '',
        imageUrl: '/projects/flare.svg',
        featured: true,
        order: 3,
        isOngoing: false,
      },
      {
        title: 'Inventory Management System',
        shortDescription:
          'Windows desktop inventory tracking application built in C#, SQLite, and Visual Studio.',
        description:
          'Developed a Windows-based desktop application in Visual Studio to manage and track inventory efficiently. Implemented SQLite database operations to add, update, delete, and search products while maintaining accurate stock data.',
        technologies: ['C#', 'SQLite', 'Visual Studio', '.NET'],
        category: 'desktop',
        githubUrl: 'https://github.com/aryanpaghadal03',
        liveUrl: '',
        imageUrl: '/projects/inventory.svg',
        featured: false,
        order: 4,
        isOngoing: false,
      },
    ]);
  }

  const skillCount = await Skill.countDocuments();
  if (skillCount === 0) {
    await Skill.insertMany([
      { name: 'React', category: 'frontend', proficiency: 92, yearsOfExperience: 2, order: 1 },
      { name: 'HTML5 & CSS3', category: 'frontend', proficiency: 95, yearsOfExperience: 3, order: 2 },
      { name: 'Tailwind CSS', category: 'frontend', proficiency: 90, yearsOfExperience: 2, order: 3 },
      { name: 'JavaScript (ES6+)', category: 'frontend', proficiency: 90, yearsOfExperience: 3, order: 4 },
      { name: 'TypeScript', category: 'frontend', proficiency: 82, yearsOfExperience: 1, order: 5 },

      { name: 'Node.js', category: 'backend', proficiency: 88, yearsOfExperience: 2, order: 1 },
      { name: 'Express.js', category: 'backend', proficiency: 90, yearsOfExperience: 2, order: 2 },
      { name: 'Java', category: 'backend', proficiency: 88, yearsOfExperience: 3, order: 3 },
      { name: 'PHP & Laravel', category: 'backend', proficiency: 82, yearsOfExperience: 2, order: 4 },
      { name: 'Python', category: 'backend', proficiency: 80, yearsOfExperience: 2, order: 5 },
      { name: 'C / C++ / C#', category: 'backend', proficiency: 84, yearsOfExperience: 3, order: 6 },
      { name: 'Servlets / JSP', category: 'backend', proficiency: 78, yearsOfExperience: 1, order: 7 },
      { name: 'REST APIs & JWT Auth', category: 'backend', proficiency: 90, yearsOfExperience: 2, order: 8 },

      { name: 'MongoDB & Mongoose', category: 'database', proficiency: 90, yearsOfExperience: 2, order: 1 },
      { name: 'MySQL', category: 'database', proficiency: 88, yearsOfExperience: 3, order: 2 },
      { name: 'SQLite', category: 'database', proficiency: 84, yearsOfExperience: 2, order: 3 },
      { name: 'Firebase', category: 'database', proficiency: 82, yearsOfExperience: 2, order: 4 },

      { name: 'Generative AI Workflows', category: 'devops', proficiency: 82, yearsOfExperience: 1, order: 1 },
      { name: 'Cloud Computing (IBM SkillsBuild)', category: 'devops', proficiency: 80, yearsOfExperience: 1, order: 2 },
      { name: 'Vercel Deployment', category: 'devops', proficiency: 88, yearsOfExperience: 2, order: 3 },
      { name: 'Razorpay & OpenRouter APIs', category: 'devops', proficiency: 86, yearsOfExperience: 1, order: 4 },

      { name: 'Git & GitHub', category: 'tools', proficiency: 90, yearsOfExperience: 3, order: 1 },
      { name: 'VS Code', category: 'tools', proficiency: 95, yearsOfExperience: 3, order: 2 },
      { name: 'Visual Studio', category: 'tools', proficiency: 85, yearsOfExperience: 2, order: 3 },
      { name: 'Android Studio', category: 'tools', proficiency: 84, yearsOfExperience: 2, order: 4 },
      { name: 'Apache NetBeans', category: 'tools', proficiency: 80, yearsOfExperience: 2, order: 5 },
      { name: 'Google Antigravity', category: 'tools', proficiency: 88, yearsOfExperience: 1, order: 6 },
    ]);
  }

  const expCount = await Experience.countDocuments();
  if (expCount === 0) {
    await Experience.insertMany([
      {
        company: 'IBM SkillsBuild & AICTE',
        position: 'Gen AI & Cloud Computing Intern',
        location: 'Remote (India)',
        type: 'internship',
        description:
          'Completed an intensive internship program on Generative AI and Cloud Computing organized by IBM SkillsBuild in association with AICTE. Acquired practical understanding of AI workflows, modern cloud concepts, and emerging computational tools.',
        technologies: ['Generative AI', 'Cloud Computing', 'IBM SkillsBuild', 'AI Workflows'],
        startDate: '2026-06',
        endDate: '2026-07',
        isCurrent: false,
        order: 1,
      },
    ]);
  }
};
