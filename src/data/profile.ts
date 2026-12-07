// All personal info for the site lives here. Edit this file to update content.

export const profile = {
  name: 'Mihir Kapoor',
  role: 'Software · FRC Team 254',
  tagline: 'Student at Bellarmine College Preparatory and software member of FRC Team 254.',
  about: [
    "I'm a student at Bellarmine College Preparatory and part of the software team at FRC Team 254.",
    'I work mostly in Java and Python, from robot code with WPILib to autonomous driving simulation with CARLA.',
    'Outside of robotics, I build personal coding projects and play chess on Lichess.',
  ],
  links: {
    github: 'https://github.com/mihkap185',
    lichess: 'https://lichess.org/@/Mihkap',
  },
};

export const highlights = [
  { icon: 'logo:254.png', label: 'Robotics', value: 'FRC Team 254' },
  { icon: 'img:bcp.png', label: 'School', value: 'Bellarmine College Prep' },
  { icon: 'logo:java', label: 'Languages', value: 'Java · Python' },
  { icon: 'logo:lichess', label: 'Chess', value: 'Lichess' },
];

// Experience & education timeline (newest first)
export const timeline = [
  {
    icon: 'logo:254.png',
    title: 'Software',
    org: 'FRC Team 254',
    description: 'Member of the software team.',
  },
  {
    icon: 'img:bcp.png',
    title: 'Student',
    org: 'Bellarmine College Preparatory',
    description: 'High school student.',
  },
];

export const skills = [
  { icon: 'logo:java', name: 'Java', category: 'Language', note: 'Primary language for robot code' },
  { icon: 'logo:python', name: 'Python', category: 'Language', note: 'Scripting, tools and simulation' },
  { icon: 'logo:wpilib', name: 'WPILib', category: 'Robotics', note: 'FRC robot programming framework' },
  { icon: 'logo:git', name: 'Git', category: 'Tools', note: 'Version control and collaboration' },
  { icon: 'logo:carla.png', name: 'CARLA', category: 'Simulation', note: 'Open-source autonomous driving simulator' },
];

export const interests = [
  {
    icon: 'logo:lichess',
    name: 'Chess',
    description: 'I play regularly on Lichess. Always up for a game.',
    link: { label: 'Lichess profile', href: 'https://lichess.org/@/Mihkap' },
  },
  {
    icon: 'code',
    name: 'Coding',
    description: 'Building games, tools and side projects in my free time.',
    link: { label: 'GitHub', href: 'https://github.com/mihkap185' },
  },
];

// Web3Forms access key (safe to be public; it only lets people send you messages).
// Messages are delivered to the email registered on Web3Forms, which is never shown on the site.
export const WEB3FORMS_KEY = '3ab7cff5-2ec5-4a30-ae12-dfd30665ed67';
