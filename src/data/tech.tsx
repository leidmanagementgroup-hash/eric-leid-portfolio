import type { ReactNode } from 'react';
import {
  SiAirtable,
  SiBlender,
  SiCss,
  SiGit,
  SiGithub,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiMake,
  SiPython,
  SiQt,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite
} from 'react-icons/si';

export interface Tech {
  name: string;
  icon: ReactNode;
  /** Official brand colour, shown on hover only. */
  brand: string;
}

/** Tools used in the projects on this site. */
export const tech: Tech[] = [
  { name: 'Python', icon: <SiPython />, brand: '#3776AB' },
  { name: 'React', icon: <SiReact />, brand: '#61DAFB' },
  { name: 'TypeScript', icon: <SiTypescript />, brand: '#3178C6' },
  { name: 'JavaScript', icon: <SiJavascript />, brand: '#F7DF1E' },
  { name: 'HTML5', icon: <SiHtml5 />, brand: '#E34F26' },
  { name: 'CSS', icon: <SiCss />, brand: '#663399' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss />, brand: '#06B6D4' },
  { name: 'Vite', icon: <SiVite />, brand: '#9135FF' },
  { name: 'GSAP', icon: <SiGreensock />, brand: '#0AE448' },
  { name: 'Make', icon: <SiMake />, brand: '#6D00CC' },
  { name: 'Airtable', icon: <SiAirtable />, brand: '#18BFFF' },
  { name: 'Qt / PySide6', icon: <SiQt />, brand: '#41CD52' },
  { name: 'Blender', icon: <SiBlender />, brand: '#E87D0D' },
  { name: 'Git', icon: <SiGit />, brand: '#F05032' },
  { name: 'GitHub', icon: <SiGithub />, brand: '#F5F5F5' }
];
