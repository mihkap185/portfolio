// All personal info for the site lives here. Edit this file to update content.

export const profile = {
  name: 'Mihir Kapoor',
  headline: 'Student · Software @ FRC Team 254 · Chess player',
  intro:
    "I'm a student at Bellarmine College Preparatory who loves building software. " +
    "I work on software for FRC Team 254, and outside of robotics I spend my time " +
    'coding personal projects and playing chess.',
  links: {
    github: 'https://github.com/mihkap185',
    lichess: 'https://lichess.org/@/Mihkap',
  },
};

export const experience = [
  {
    role: 'Software',
    org: 'FRC Team 254',
    description: 'Member of the software team.',
  },
];

export const education = [
  {
    school: 'Bellarmine College Preparatory',
    description: 'High school student.',
  },
];

export const skills = [
  { name: 'Java', note: 'Primary language for robot code' },
  { name: 'Python', note: 'Scripting, tools and simulation' },
  { name: 'WPILib', note: 'FRC robot programming framework' },
  { name: 'Git', note: 'Version control and collaboration' },
  { name: 'CARLA', note: 'Open-source autonomous driving simulator' },
];

export const interests = [
  {
    name: 'Chess',
    description: 'I play regularly on Lichess.',
    link: { label: 'Lichess profile', href: 'https://lichess.org/@/Mihkap' },
  },
  {
    name: 'Coding',
    description: 'Building games, tools and side projects in my free time.',
    link: { label: 'GitHub', href: 'https://github.com/mihkap185' },
  },
];

// Web3Forms access key (safe to be public; it only lets people send you messages).
// Messages are delivered to the email registered on Web3Forms, which is never shown on the site.
export const WEB3FORMS_KEY = '3ab7cff5-2ec5-4a30-ae12-dfd30665ed67';
