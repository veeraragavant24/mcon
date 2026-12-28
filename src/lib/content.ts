export const college = {
  name: 'Madha College of Nursing',
  shortName: 'Madha Nursing',
  tagline: 'Empowering Care. Inspiring Compassion. Shaping Future Nurses.',
  established: 1998,
  trust: 'Soosaiya Peter Educational Trust',
  university: 'The Tamil Nadu Dr. M.G.R. Medical University, Chennai',
  address: 'Madha Nagar, Somangalam Road, Kundrathur, Chennai – 600 069, Tamil Nadu, India',
  phone: '+91 91576 51234',
  phoneAlt: '+91 72749 01234',
  email: 'info@madhanursing.in',
  phoneHref: 'tel:+919157651234',
  emailHref: 'mailto:info@madhanursing.in',
};

export interface Programme {
  code: string;
  name: string;
  duration: string;
  intake: string;
  level: string;
  
}

export const programmes: Programme[] = [
    {
    code: 'B.Sc',
    name: 'Bachelor of Science in Nursing',
    duration: '4 Years',
    intake: '100 Seats',
    level: 'Undergraduate',
  },
  {
    code: 'M.Sc',
    name: 'Master of Science in Nursing',
    duration: '2 Years',
    intake: '30 Seats',
    level: 'Postgraduate',
  },
  {
    code: 'P.B.B.Sc',
    name: 'Post Basic B.Sc. Nursing',
    duration: '2 Years',
    intake: '30 Seats',
    level: 'Undergraduate',
  },
];

export interface Department {
  name: string;
  description: string;
  icon: string;
}

export const departments: Department[] = [
  {
    name: 'Medical Surgical Nursing',
    description: 'Develops skills in managing complex medical and surgical patient care across specialties.',
    icon: 'Stethoscope',
  },
  {
    name: 'Pediatric Nursing',
    description: 'Trains students in specialised care for neonates, infants, children, and adolescents.',
    icon: 'Baby',
  },
  {
    name: 'Community Health Nursing',
    description: 'Prepares nurses for public health, primary care, and rural community outreach.',
    icon: 'Users',
  },
  {
    name: 'Obstetrics & Gynaecological Nursing',
    description: 'Provides comprehensive training in maternal, newborn, and reproductive healthcare.',
    icon: 'HeartPulse',
  },
  {
    name: 'Psychiatric Nursing',
    description: 'Equips students with skills in therapeutic communication and evidence-based mental healthcare.',
    icon: 'Brain',
  },
  {
    name: 'Nursing Research',
    description: 'Promotes evidence-based practice, faculty research, and academic innovation.',
    icon: 'GraduationCap',
  },
];

export const whyChoose = [
  { title: '18 Affiliated Hospitals', description: 'Live clinical rotations across premier hospitals in Chennai and beyond' },
  { title: 'Modern Laboratories', description: 'A specialized educational environment with high-fidelity simulation stations, clinical practice beds and workstations, task trainers, and anatomy models.' },
  { title: 'Research Culture', description: 'Research activities in an institution involve systematic investigations and scholarly publications presented at national and international forums.' },
  { title: 'Global Alumni Network', description: 'Graduates working in USA, UK, UAE, Canada, Australia, and 25+ countries' },
];

export const facilities = [
  'Library', 'Girls Hostel', 'Boys Hostel', 'Laboratory', 'Auditorium', 'AV Theater',
  'Transport', 'Cafeteria', 'Sports', 'Gym', 'Free WiFi', '24/7 Security',
];

export const galleryImages: { url: string; alt: string }[] = [
  { url: 'https://images.pexels.com/photos/35645510/pexels-photo-35645510.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Nursing students practising blood draw techniques under supervision in a clinical lab' },
  { url: 'https://images.pexels.com/photos/35645528/pexels-photo-35645528.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Nursing students in hands-on training with a medical dummy in a clinical setting' },
  { url: 'https://images.pexels.com/photos/35645529/pexels-photo-35645529.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Nursing students practising on a medical mannequin in a simulation lab' },
  { url: 'https://images.pexels.com/photos/6129680/pexels-photo-6129680.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'A nurse caring for a patient in a hospital ward' },
  { url: 'https://images.pexels.com/photos/40117754/pexels-photo-40117754.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Students in lab coats studying using microscopes' },
  { url: 'https://images.pexels.com/photos/29229903/pexels-photo-29229903.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Graduates in gowns celebrating outdoors' },
  { url: 'https://images.pexels.com/photos/35645504/pexels-photo-35645504.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Nursing students in blue scrubs practising patient care using a mannequin' },
  { url: 'https://images.pexels.com/photos/6129685/pexels-photo-6129685.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'A nurse offering comfort by holding a patient hand in a hospital bed' },
];

export const heroImage =
  'https://images.pexels.com/photos/35645507/pexels-photo-35645507.jpeg?auto=compress&cs=tinysrgb&w=1920';

export const aboutImage =
  'https://images.pexels.com/photos/35645518/pexels-photo-35645518.jpeg?auto=compress&cs=tinysrgb&w=940';

export const trainingImage =
  'https://images.pexels.com/photos/30902100/pexels-photo-30902100.jpeg?auto=compress&cs=tinysrgb&w=940';

export const campusImage =
  'https://images.pexels.com/photos/5147366/pexels-photo-5147366.jpeg?auto=compress&cs=tinysrgb&w=940';

export const labImage =
  'https://images.pexels.com/photos/15290006/pexels-photo-15290006.jpeg?auto=compress&cs=tinysrgb&w=940';

export const graduationImage =
  'https://images.pexels.com/photos/7972741/pexels-photo-7972741.jpeg?auto=compress&cs=tinysrgb&w=940';
