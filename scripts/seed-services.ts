import mongoose from "mongoose";
import Service from "../models/Service";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/practice";

const services = [
  {
    title: "Web Development",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400",
    desc: "Custom website development using modern technologies like React, Next.js, and Node.js.",
    price: 2500,
  },
  {
    title: "Mobile App Development",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400",
    desc: "Native and cross-platform mobile applications for iOS and Android.",
    price: 5000,
  },
  {
    title: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
    desc: "User-centered design solutions including wireframes, prototypes, and final designs.",
    price: 1500,
  },
  {
    title: "SEO Optimization",
    image: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=400",
    desc: "Improve your website's visibility on search engines with our SEO services.",
    price: 800,
  },
  {
    title: "Cloud Services",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400",
    desc: "AWS, Azure, and Google Cloud setup, migration, and management.",
    price: 3000,
  },
  {
    title: "Database Management",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400",
    desc: "Database design, optimization, and maintenance for SQL and NoSQL databases.",
    price: 1200,
  },
  {
    title: "API Development",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400",
    desc: "RESTful and GraphQL API development with proper documentation.",
    price: 2000,
  },
  {
    title: "DevOps Services",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400",
    desc: "CI/CD pipelines, Docker, Kubernetes, and infrastructure automation.",
    price: 3500,
  },
  {
    title: "Cybersecurity",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400",
    desc: "Security audits, penetration testing, and vulnerability assessments.",
    price: 4000,
  },
  {
    title: "Technical Consulting",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    desc: "Expert advice on technology stack, architecture, and best practices.",
    price: 150,
  },
];

async function seedServices() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing services
    await Service.deleteMany({});
    console.log("Cleared existing services");

    // Insert new services
    const result = await Service.insertMany(services);
    console.log(`Inserted ${result.length} services`);

    console.log("Seeding completed successfully!");
  } catch (error) {
    console.error("Error seeding services:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  }
}

seedServices();
