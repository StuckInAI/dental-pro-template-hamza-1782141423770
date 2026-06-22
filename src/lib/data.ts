import type { Procedure, Service, Testimonial, Doctor } from '@/types';

export const procedures: Procedure[] = [
  {
    id: 'p1',
    name: 'Dental Consultation',
    description: 'Comprehensive oral examination and treatment planning.',
    price: '₹500',
    duration: '30 min',
  },
  {
    id: 'p2',
    name: 'Teeth Cleaning & Polishing',
    description: 'Scaling, polishing and stain removal for a sparkling smile.',
    price: '₹1,500',
    duration: '45 min',
    popular: true,
  },
  {
    id: 'p3',
    name: 'Tooth Filling (Composite)',
    description: 'Tooth-colored composite filling for cavities.',
    price: '₹2,000',
    duration: '45 min',
  },
  {
    id: 'p4',
    name: 'Root Canal Treatment',
    description: 'Single-visit RCT with painless anaesthesia.',
    price: '₹4,500',
    duration: '60 min',
    popular: true,
  },
  {
    id: 'p5',
    name: 'Tooth Extraction',
    description: 'Simple to surgical extractions with utmost care.',
    price: '₹1,200',
    duration: '30 min',
  },
  {
    id: 'p6',
    name: 'Dental Crown (Zirconia)',
    description: 'Premium zirconia crowns for strength and aesthetics.',
    price: '₹8,500',
    duration: '2 visits',
  },
  {
    id: 'p7',
    name: 'Teeth Whitening',
    description: 'In-office laser whitening for instant brightening.',
    price: '₹7,000',
    duration: '60 min',
    popular: true,
  },
  {
    id: 'p8',
    name: 'Dental Implant',
    description: 'Titanium implants with lifetime warranty.',
    price: '₹25,000',
    duration: '2 visits',
  },
  {
    id: 'p9',
    name: 'Braces (Metal)',
    description: 'Traditional orthodontic correction.',
    price: '₹35,000',
    duration: '18–24 months',
  },
  {
    id: 'p10',
    name: 'Invisalign / Clear Aligners',
    description: 'Virtually invisible aligners for adults & teens.',
    price: '₹1,20,000',
    duration: '12–18 months',
  },
  {
    id: 'p11',
    name: 'Kids Dental Care',
    description: 'Pediatric checkups, fluoride & sealants.',
    price: '₹800',
    duration: '30 min',
  },
  {
    id: 'p12',
    name: 'Smile Makeover',
    description: 'Full cosmetic transformation tailored to you.',
    price: 'On Consultation',
    duration: 'Custom',
  },
];

export const services: Service[] = [
  {
    id: 's1',
    title: 'General Dentistry',
    description: 'Routine checkups, cleanings, fillings and preventive care for the whole family.',
    icon: 'Stethoscope',
  },
  {
    id: 's2',
    title: 'Cosmetic Dentistry',
    description: 'Veneers, whitening and smile makeovers to give you the confidence you deserve.',
    icon: 'Sparkles',
  },
  {
    id: 's3',
    title: 'Orthodontics',
    description: 'Braces and clear aligners to perfectly align your teeth at any age.',
    icon: 'Smile',
  },
  {
    id: 's4',
    title: 'Dental Implants',
    description: 'Permanent tooth replacement solutions that look and feel natural.',
    icon: 'Anchor',
  },
  {
    id: 's5',
    title: 'Root Canal Therapy',
    description: 'Painless single-sitting root canals using advanced rotary endodontics.',
    icon: 'Activity',
  },
  {
    id: 's6',
    title: 'Pediatric Dentistry',
    description: 'Gentle, fun-filled dental care tailored specifically for our youngest patients.',
    icon: 'Baby',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Priya Sharma',
    role: 'Marketing Manager',
    rating: 5,
    text: 'Absolutely the best dental experience I have ever had. The clinic is spotless, the staff is warm, and Dr. Mehta made my root canal genuinely painless!',
    avatar: 'https://i.pravatar.cc/150?img=47',
  },
  {
    id: 't2',
    name: 'Rahul Verma',
    role: 'Software Engineer',
    rating: 5,
    text: 'Got my Invisalign done here. Transparent pricing, world-class equipment, and the WhatsApp booking made everything so easy. Highly recommend!',
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
  {
    id: 't3',
    name: 'Anita Desai',
    role: 'Teacher',
    rating: 5,
    text: 'My kids actually look forward to dental visits now! The pediatric team is incredible and they explain everything so patiently.',
    avatar: 'https://i.pravatar.cc/150?img=44',
  },
];

export const doctors: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Arjun Mehta',
    title: 'BDS, MDS — Endodontist',
    bio: '15+ years of experience in painless root canal therapy and smile makeovers.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 'd2',
    name: 'Dr. Neha Kapoor',
    title: 'BDS, MDS — Orthodontist',
    bio: 'Specialist in Invisalign & clear aligners. Certified Invisalign Platinum provider.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 'd3',
    name: 'Dr. Sameer Joshi',
    title: 'BDS — Implantologist',
    bio: 'Performed 2,000+ successful implant surgeries with a 99% success rate.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80&auto=format&fit=crop',
  },
];
