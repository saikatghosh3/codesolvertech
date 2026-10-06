export interface ExpertiseCard {
  id: string;
  iconName: "Lightbulb" | "PenTool" | "Code2" | "Rocket";
  title: string;
  description: string;
  accentColor: string;
  duration: string;
  deliverables: string[];
}

export const EXPERTISE_CARDS: ExpertiseCard[] = [
  {
    id: "discover",
    iconName: "Lightbulb",
    title: "Discover & Plan",
    description:
      "Every project starts with understanding your business, your users, and what you want to achieve. We define the requirements, features, and technical direction before development begins.",
    accentColor: "#0ea5e9",
    duration: "Planning & Strategy",
    deliverables: ["Business Requirements", "Feature Planning", "Technology Selection"],
  },
  {
    id: "design",
    iconName: "PenTool",
    title: "Design & Build",
    description:
      "We create modern, responsive interfaces that are easy to use and consistent with your brand. Our development process focuses on clean UI, smooth interactions, and a reliable experience across devices.",
    accentColor: "#6366f1",
    duration: "Design & Frontend",
    deliverables: ["UI Implementation", "Responsive Development", "Interactive Experiences"],
  },
  {
    id: "develop",
    iconName: "Code2",
    title: "Develop & Integrate",
    description:
      "Once the interface is ready, we build the functionality behind it. We work with modern frontend and backend technologies to connect APIs, databases, authentication, admin systems, and other required features.",
    accentColor: "#8b5cf6",
    duration: "Development & Integration",
    deliverables: ["Frontend Development", "Backend & API Integration", "Database & Admin Panel"],
  },
  {
    id: "launch",
    iconName: "Rocket",
    title: "Test, Launch & Support",
    description:
      "Before your product goes live, we test its core functionality, fix issues, and make sure everything is ready for deployment. After launch, we help ensure your product continues to work smoothly.",
    accentColor: "#10b981",
    duration: "Launch & Handover",
    deliverables: ["Testing & Optimization", "Deployment", "Post-Launch Support"],
  },
];
