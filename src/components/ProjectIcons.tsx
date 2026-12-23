import React from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectIconProps {
  iconKey: ProjectItem['iconKey'];
  className?: string;
  style?: React.CSSProperties;
}

export const ProjectLineIcon: React.FC<ProjectIconProps> = ({ iconKey, className, style }) => {
  const shared = {
    className,
    style,
    viewBox: '0 0 40 40',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (iconKey) {
    case 'recycle':
      return (
        <svg {...shared}>
          <path d="M13 11l7-6 7 6" />
          <path d="M20 5v11" />
          <path d="M8 23l-3 6h11" />
          <path d="M5 29l7-11" />
          <path d="M32 23l3 6H24" />
          <path d="M35 29l-7-11" />
          <circle cx="20" cy="24" r="3" />
        </svg>
      );
    case 'eye':
      return (
        <svg {...shared}>
          <path d="M4 20s6-10 16-10 16 10 16 10-6 10-16 10S4 20 4 20z" />
          <circle cx="20" cy="20" r="5" />
          <circle cx="20" cy="20" r="1.5" fill="currentColor" stroke="none" />
          <path d="M20 5v3M20 32v3" />
        </svg>
      );
    case 'route':
      return (
        <svg {...shared}>
          <circle cx="9" cy="30" r="3.5" />
          <circle cx="31" cy="10" r="3.5" />
          <path d="M12.5 30h8.5a4 4 0 0 0 4-4V14a4 4 0 0 1 2.5-3.7" />
          <circle cx="20" cy="20" r="2.2" />
          <path d="M9 12h6M9 17h4" />
        </svg>
      );
    case 'sprout':
      return (
        <svg {...shared}>
          <path d="M20 34V16" />
          <path d="M20 22c-6 0-11-4-11-10 6 0 11 4 11 10z" />
          <path d="M20 18c6 0 11-4 11-10-6 0-11 4-11 10z" />
          <path d="M11 34h18" />
        </svg>
      );
    case 'book':
      return (
        <svg {...shared}>
          <path d="M7 9.5C7 8.1 8.1 7 9.5 7H20v25H9.5A2.5 2.5 0 0 0 7 34.5v-25z" />
          <path d="M33 9.5C33 8.1 31.9 7 30.5 7H20v25h10.5a2.5 2.5 0 0 1 2.5 2.5v-25z" />
          <path d="M11 14h5M11 19h5M24 14h5M24 19h5" />
        </svg>
      );
    case 'pulse':
      return (
        <svg {...shared}>
          <rect x="6" y="7" width="28" height="26" rx="2" />
          <path d="M10 21h5l3-7 4 13 3-6h5" />
          <path d="M12 12h4" />
        </svg>
      );
  }
};
