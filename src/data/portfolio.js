// Edit this file, then rebuild. All public paths are relative to the site root.
// Replace sample URLs AND set the corresponding placeholder flag to false.
const projectLinks = {
  source: 'https://github.com/yourusername/project',
  demo: 'https://example.com',
  sourcePlaceholder: true,
  demoPlaceholder: true,
  image: null, // Optional e.g. '/images/projects/nexus.webp'. Defaults to a custom mockup.
}

export const portfolioData = {
  name: 'Chethan HC',
  logo: 'Chethan',
  initials: 'CH',
  role: 'Java Full Stack Developer',
  heroHeadline: 'Java Backend Developer',
  availableForWork: true,
  availability: 'Available for opportunities',
  intro:
    'I build scalable backend systems, reliable APIs and modern applications using Java, Spring Boot and microservices.',
  bio: 'I am a software developer passionate about backend engineering, distributed systems and building practical applications. I enjoy working with Java, Spring Boot, databases and microservices to solve real-world problems. I am constantly exploring new technologies and improving my understanding of system design and software architecture.',
  location: 'Raja Rajeshwari Nagar, Bangalore, Karnataka, India',
  shortLocation: 'Raja Rajeshwari Nagar, Bangalore, Karnataka, India',
  interests: 'System design & software architecture',
  profileImage: '/images/profile.webp',
  resume: '/ChethanResume.pdf',
  email: 'chethu1165@gmail.com',
  phone: '8951244451',
  github: 'https://github.com/chethu1165',
  linkedin: 'https://www.linkedin.com/in/chethan-hc',
  placeholders: { resume: false, email: false, github: false, linkedin: false },
  siteUrl: '', // Optional absolute production URL for canonical and social metadata.
  contactTitle: "Let's build something together.",
  contactText:
    "Have an opportunity, a project idea or simply want to connect? I'd love to hear from you.",
  skills: [
    { title: 'Programming Languages', items: ['Java', 'JavaScript', 'SQL'] },
    {
      title: 'Backend Development',
      items: [
        'Spring Boot',
        'Spring Security',
        'Spring Data JPA',
        'Hibernate',
        'REST APIs',
        'Microservices',
        'Spring Cloud',
      ],
    },
    { title: 'Frontend Development', items: ['React', 'React Native', 'HTML', 'CSS', 'Tailwind CSS'] },
    { title: 'Databases', items: ['MySQL', 'MongoDB', 'Firebase Firestore', 'Redis'] },
    {
      title: 'Tools and Technologies',
      items: ['Git', 'GitHub', 'Docker', 'Postman', 'Maven', 'IntelliJ IDEA', 'VS Code'],
    },
    { title: 'Currently Learning', items: ['AWS', 'Kubernetes', 'Kafka', 'System Design'] },
  ],
  filters: ['All', 'Backend', 'Full Stack', 'Mobile', 'Web'],
  projects: [
    {
      ...projectLinks, // Override individual link fields below this line.
      id: 'nexus',
      source: 'https://github.com/chethanhc8951/NexusCart',
      sourcePlaceholder: false,
      name: 'NexusCart',
      title: 'E-Commerce Microservices Platform',
      description:
        'A microservices-based e-commerce application featuring authentication, product management, shopping carts and order management.',
      details:
        'The shopping flow connects a React storefront to Spring Boot services. Customers can sign in, browse the product catalog, add items to a cart and place an order.',
      tech: ['Java', 'Spring Boot', 'Spring Cloud', 'MySQL', 'MongoDB', 'React', 'Docker'],
      categories: ['Full Stack'],
    },
    {
      ...projectLinks,
      id: 'ride',
      source: 'https://github.com/chethanhc8951/Ridex',
      sourcePlaceholder: false,
      name: 'RideX',
      title: 'Ride Booking Application',
      description:
        'A ride-booking application built around independent backend services for ride management, driver management and location tracking.',
      details:
        'A React Native interface brings ride requests, driver information and location updates together. The backend separates each of these responsibilities into a dedicated service.',
      tech: ['Spring Boot', 'React Native', 'Redis', 'MySQL', 'JWT', 'Microservices'],
      categories: ['Backend', 'Mobile'],
    },
    {
      ...projectLinks,
      id: 'expense',
      name: 'Expork',
      title: 'Personal Expense Tracker',
      description:
        'A mobile application for tracking daily expenses, managing transaction history and visualising spending patterns.',
      details:
        'The app combines an overview of spending with a chronological transaction list. Users can move from a spending trend to the individual expenses behind it.',
      tech: ['React Native', 'Expo', 'Spring Boot', 'Firebase', 'Cloudinary'],
      categories: ['Full Stack', 'Mobile'],
    },
  ],
  experience: [
    {
      role: 'Software Developer',
      company: 'Amagle Software',
      dates: 'July 2025 – November 2025',
      tasks: [
        'Built 10+ REST APIs with Java and Spring Boot to manage 500+ employee records.',
        'Secured employee data with authentication and role-based access control (RBAC).',
        'Developed backend services using Hibernate, dependency injection and transaction management.',
      ],
    },
    {
      role: 'Web Development Intern',
      company: 'CODSOFT',
      dates: 'July 2024 – August 2024',
      tasks: [
        'Built responsive applications with HTML5, CSS3 and JavaScript, improving mobile compatibility scores from 65% to 95%.',
        'Integrated REST APIs to display real-time data updates.',
      ],
    },
  ],
  education: [
    {
      degree: 'Master of Computer Application (MCA)',
      school: 'RNS Institute of Technology, Bangalore, Karnataka',
      dates: 'February 2024 – November 2025',
      cgpa: '8.9/10',
    },
    {
      degree: 'Bachelor of Computer Application (BCA)',
      school: 'P.E.S Institute of Advanced Management Studies, Shimoga, Karnataka',
      dates: 'June 2020 – October 2023',
      percentage: '68%',
    },
  ],
}
