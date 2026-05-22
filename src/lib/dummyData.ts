export interface Mentor {
  id: string;
  name: string;
  role: string;
  company: string;
  skills: string[];
  experience: string;
  rating: number;
  reviews: number;
  about: string;
  price: number;
  photoUrl: string;
  availableSlots: string[];
}

export const mentors: Mentor[] = [
  {
    id: "m1",
    name: "Alex Johnson",
    role: "Senior Frontend Engineer",
    company: "Google",
    skills: ["React", "Next.js", "Tailwind CSS"],
    experience: "8 years",
    rating: 4.9,
    reviews: 124,
    about: "I've been building scalable web applications at Google for the past 4 years. Before that, I worked at several high-growth startups. I love helping junior developers find their path and master modern frontend tools.",
    price: 50,
    photoUrl: "https://cdn-icons-png.flaticon.com/128/456/456212.png",
    availableSlots: ["Monday 10:00 AM", "Monday 2:00 PM", "Wednesday 6:00 PM"],
  },
  {
    id: "m2",
    name: "Sarah Chen",
    role: "Engineering Manager",
    company: "Stripe",
    skills: ["System Design", "Leadership", "Node.js"],
    experience: "10+ years",
    rating: 5.0,
    reviews: 89,
    about: "Transitioning from a senior IC to management can be tricky. I can help you with system design interviews, career progression, and backend node.js architecture.",
    price: 80,
    photoUrl: "https://cdn-icons-png.flaticon.com/128/456/456212.png",
    availableSlots: ["Tuesday 9:00 AM", "Thursday 4:00 PM"],
  },
  {
    id: "m3",
    name: "Michael Smith",
    role: "Staff Software Engineer",
    company: "Netflix",
    skills: ["Python", "Distributed Systems", "AWS"],
    experience: "12 years",
    rating: 4.8,
    reviews: 210,
    about: "Specializing in high-availability backend systems. If you're looking to crack big tech interviews or architecture questions, I'm here to guide you.",
    price: 70,
    photoUrl: "https://cdn-icons-png.flaticon.com/128/456/456212.png",
    availableSlots: ["Friday 1:00 PM", "Saturday 10:00 AM"],
  },
  {
    id: "m4",
    name: "Emily Rodriguez",
    role: "UX/UI Designer",
    company: "Airbnb",
    skills: ["Figma", "User Research", "Prototyping"],
    experience: "7 years",
    rating: 4.9,
    reviews: 65,
    about: "Creating delightful and accessible user experiences is my jam. Let's review your portfolio, talk about design systems, or practice whiteboard challenges.",
    price: 45,
    photoUrl: "https://cdn-icons-png.flaticon.com/128/456/456212.png",
    availableSlots: ["Monday 3:00 PM", "Wednesday 11:00 AM", "Friday 9:00 AM"],
  }
];

export interface Booking {
  id: string;
  mentorId: string;
  studentName: string;
  date: string;
  time: string;
  topic: string;
  status: "pending" | "accepted" | "rejected" | "completed";
}

export const myBookings: Booking[] = [
  {
    id: "b1",
    mentorId: "m1",
    studentName: "Yaswanth",
    date: "2023-11-15",
    time: "10:00 AM",
    topic: "React Best Practices",
    status: "accepted",
  },
  {
    id: "b2",
    mentorId: "m2",
    studentName: "Yaswanth",
    date: "2023-11-20",
    time: "4:00 PM",
    topic: "System Design Mock Interview",
    status: "pending",
  }
];

export const mentorDashboardBookings: Booking[] = [
  {
    id: "b3",
    mentorId: "m1",
    studentName: "John Doe",
    date: "2023-11-14",
    time: "2:00 PM",
    topic: "Portfolio Review",
    status: "pending",
  },
  {
    id: "b4",
    mentorId: "m1",
    studentName: "Alice Smith",
    date: "2023-11-10",
    time: "6:00 PM",
    topic: "Mock Interview",
    status: "completed",
  }
];
