// Mock data for Faizan Kaishar's DevOps Portfolio

export const personalInfo = {
  name: "Faizan Kaishar",
  title: "DevOps Engineer",
  roles: ["DevOps Engineer", "Cloud Architect", "Freelancer", "Mentor"],
  bio: "Detail-oriented and aspiring Cloud & DevOps Engineer with 2 years of experience in a mobile manufacturing company, specializing in monitoring and troubleshooting production machinery to ensure seamless operations. Currently developing hands-on expertise in Linux, AWS, Python scripting, Git, CI/CD pipelines (GitHub Actions), Docker, and Terraform to automate and optimize cloud infrastructure workflows. Passionate about leveraging a strong foundation in system monitoring, problem-solving, and process optimization to design and implement scalable DevOps solutions in cloud-native environments.",
  tagline: "Cloud and DevOps Engineer focused on building automated pipelines, managing cloud infrastructure, and ensuring system reliability. My passion lies in optimizing deployment processes and creating scalable, secure environments.",
  image: "/api/placeholder/400/400",
  age: 26,
  birthday: "23 March 1999",
  phone: "+91 8540932264",
  email: "faizankaishar9@gmail.com",
  city: "Noida, Uttar Pradesh, India",
  degree: "B.Tech",
  freelance: "Available",
  linkedin: "https://www.linkedin.com/in/faizan-kaishar-5b53a7235/",
  github: "https://github.com/faiz1487",
  twitter: "#",
  instagram: "#"
};

export const skills = [
  { name: "Linux", level: 80, category: "system" },
  { name: "AWS", level: 70, category: "cloud" },
  { name: "CI/CD", level: 80, category: "devops" },
  { name: "GitHub", level: 75, category: "tools" },
  { name: "Cloud Computing", level: 70, category: "cloud" },
  { name: "Terraform", level: 55, category: "iac" },
  { name: "Docker", level: 75, category: "containers" },
  { name: "Kubernetes", level: 65, category: "orchestration" },
  { name: "Python/Bash", level: 70, category: "scripting" },
  { name: "Jenkins", level: 75, category: "cicd" },
  { name: "Ansible", level: 60, category: "automation" },
  { name: "Monitoring", level: 70, category: "observability" }
];

export const experience = [
  {
    id: 1,
    title: "DevOps Engineer",
    company: "Current Role",
    location: "Bawal, Haryana",
    period: "2024 - Present",
    responsibilities: [
      "Designed, deployed, and managed AWS infrastructure (EC2, S3, IAM, VPC, CloudWatch), improving scalability and reducing downtime by 30%.",
      "Built and automated CI/CD pipelines using Jenkins and GitHub Actions, increasing deployment speed by 40%.",
      "Implemented Infrastructure as Code (IaC) with Terraform to ensure consistent and reliable environment provisioning.",
      "Containerized applications using Docker and orchestrated with Kubernetes (EKS), achieving 99.9% uptime."
    ]
  },
  {
    id: 2,
    title: "Support Engineer",
    company: "MCM Telecom Equipment Pvt Ltd",
    location: "India",
    period: "2023 - 2024",
    responsibilities: [
      "Administered and maintained Linux-based systems to ensure 99.9% system uptime and reliable performance.",
      "Performed system upgrades, security patching, and log health checks to maintain optimal server health and reliability.",
      "Automated routine maintenance and supervision tasks using Bash/Shell scripting, optimizing efficiency by 35% and reducing downtime by 25%."
    ]
  }
];

export const education = [
  {
    id: 1,
    degree: "Bachelor of Technology",
    field: "Electronics and Communication Engineering",
    institution: "Roorkee College of Engineering, Roorkee",
    period: "2019 - 2023",
    location: "Roorkee, India"
  }
];

export const projects = [
  {
    id: 1,
    title: "AWS Infrastructure Automation",
    category: "Infrastructure as Code",
    description: "Automated AWS infrastructure provisioning using Terraform, managing EC2, S3, VPC, and IAM resources with version-controlled configurations.",
    technologies: ["Terraform", "AWS", "GitHub Actions"],
    image: "/api/placeholder/600/400",
    link: "#"
  },
  {
    id: 2,
    title: "CI/CD Pipeline Implementation",
    category: "DevOps Automation",
    description: "Built end-to-end CI/CD pipelines using Jenkins and GitHub Actions, automating build, test, and deployment processes with 40% faster deployment cycles.",
    technologies: ["Jenkins", "GitHub Actions", "Docker"],
    image: "/api/placeholder/600/400",
    link: "#"
  },
  {
    id: 3,
    title: "Kubernetes Cluster Management",
    category: "Container Orchestration",
    description: "Deployed and managed production Kubernetes clusters on AWS EKS, implementing auto-scaling, monitoring, and achieving 99.9% uptime.",
    technologies: ["Kubernetes", "AWS EKS", "Helm"],
    image: "/api/placeholder/600/400",
    link: "#"
  },
  {
    id: 4,
    title: "Monitoring & Alerting System",
    category: "Observability",
    description: "Implemented comprehensive monitoring solution using Prometheus and Grafana with custom dashboards and alerting for infrastructure health.",
    technologies: ["Prometheus", "Grafana", "CloudWatch"],
    image: "/api/placeholder/600/400",
    link: "#"
  },
  {
    id: 5,
    title: "Docker Containerization",
    category: "Containerization",
    description: "Containerized legacy applications using Docker, creating multi-stage builds and optimizing image sizes for faster deployments.",
    technologies: ["Docker", "Docker Compose", "Registry"],
    image: "/api/placeholder/600/400",
    link: "#"
  },
  {
    id: 6,
    title: "Ansible Automation Playbooks",
    category: "Configuration Management",
    description: "Developed Ansible playbooks for server configuration, application deployment, and infrastructure management across multiple environments.",
    technologies: ["Ansible", "Python", "YAML"],
    image: "/api/placeholder/600/400",
    link: "#"
  }
];

export const stats = [
  { label: "Years Experience", value: "2+", icon: "briefcase" },
  { label: "Projects Completed", value: "15+", icon: "code" },
  { label: "Cloud Deployments", value: "30+", icon: "cloud" },
  { label: "Uptime Achieved", value: "99.9%", icon: "activity" }
];

export const certifications = [
  "AWS Cloud Practitioner (In Progress)",
  "Linux System Administration",
  "Docker & Kubernetes Fundamentals"
];
