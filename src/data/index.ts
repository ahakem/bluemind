// Team data
export const team = [
  {
    name: "Hakim",
    position: "Co-Founder | president | Athlete | AIDA Judge & Safety",
    image: "/images/hakim.webp",
    bio: "Hakim discovered freediving in 2021, just before relocating to the Netherlands. What started as curiosity quickly grew into passion, leading him to become a 4x Egyptian national record holder. He is an AIDA-certified judge and safety diver, and has represented Egypt at two World Championships. Beyond competing, Hakim enjoys training, coaching, and building a safe and welcoming freediving community through BlueMind.",
  },
  {
    name: "Jamie Lingwood",
    position: "Vice President | Secretary | Molchanovs Wave 2 Instructor | Founder of Fanatic Freedivers",
    image: "/images/jamie.webp",
    bio: "Jamie is a Molchanovs Wave 2 Instructor and the founder of Fanatic Freedivers. Much of his diving is done in dark, cold lakes, where low visibility and cold water leave no room for shortcuts on preparation, buddying, and safety. As vice president and secretary he keeps Blue Mind organised behind the scenes, and on the pool deck he enjoys helping newer divers settle in and build calm, solid technique.",
  },
];

// Gallery data
export const gallery = [
  { title: "Freediver in the pool", image: "/images/gallery/19.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/21.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/8.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/22.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/1.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/4.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/2.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/3.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/5.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/6.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/7.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/9.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/10.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/11.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/12.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/13.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/14.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/15.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/16.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/17.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/18.webp" },
  { title: "Freediver in the pool", image: "/images/gallery/20.webp" },
];

// Community Partners data — actual data loaded from Firestore; these are unused fallbacks
export const partners: {
  id: number;
  name: string;
  logo: string;
  description: string;
  website: string;
  socialLink: string;
  socialPlatform: string;
}[] = [];

// Guest Instructors / Collaborators data — actual data loaded from Firestore; these are unused fallbacks
export const guestInstructors: {
  id: number;
  name: string;
  image: string;
  specialty: string;
  bio: string;
  socialLink: string;
  socialPlatform: string;
}[] = [];
