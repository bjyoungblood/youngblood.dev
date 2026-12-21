import type { ReactNode } from 'react';

export interface Job {
  organization: string;
  position: string;
  start: string;
  end: string;
  highlights: ReactNode[];
}

export const experience: Job[] = [
  {
    organization: 'One Raven',
    position: 'Vice President, Hardware',
    start: 'May 2026',
    end: 'Present',
    highlights: [
      'Lead hardware and embedded software development, from hardware design and firmware architecture through product certification and production',
      'Build firmware on Nerves (Elixir) for the One Raven Home Server and other products, with support for Matter and Thread',
      'Run Thread, Matter, and other product certifications, including automated hardware-in-the-loop conformance testing ',
    ],
  },
  {
    organization: 'SmartRent',
    position: 'Staff Software Engineer',
    start: 'Apr 2020',
    end: 'May 2026',
    highlights: [
      "Provided technical leadership for SmartRent's core platform before transitioning to firmware development",
      <>
        Worked on <a href="https://github.com/smartrent/grizzly">Grizzly</a>, an
        open-source Elixir Z-Wave library, and on Z-Wave support across
        SmartRent&apos;s devices
      </>,
      'Shipped the Alloy SmartHome Hub, Hub+, and Fusion hub from firmware through release',
    ],
  },
  {
    organization: 'BodeTree',
    position: 'Chief Technology Officer',
    start: 'Jan 2016',
    end: 'Dec 2019',
    highlights: [
      'Designed and developed a custom software suite to provide small businesses and franchises with solutions for financial management, business development, and compliance and risk management',
      'Integrated with major US banks to provide enterprise-class financial analytics tools to small businesses',
    ],
  },
  {
    organization: 'Colony American Homes',
    position: 'Engineering Manager',
    start: 'Jul 2014',
    end: 'Jan 2016',
    highlights: [
      "Developed custom ETL and reporting tools, including the industry's fastest solution for extracting data from Yardi Voyager, enabling key reports for managers and executives to be generated in real-time",
      'Built custom online rental application with a focus on accessibility and ease of use, resulting in a 30% increase in application completion rate',
      'Oversaw development of an IoT-based self-showing program to enable qualified prospective residents to tour a property without requiring a rental agent to be present',
    ],
  },
  {
    organization: 'Synapse Studios',
    position: 'Senior Developer',
    start: 'Jan 2013',
    end: 'Jun 2014',
    highlights: [
      'Engaged directly with clients to produce top-quality software within time and budget constraints',
      'Implemented industry best practices such as unit testing, continuous integration and deployment, and SOLID engineering principles',
      'Mentored team members with a focus on skills and career development',
    ],
  },
];

export const education: Job = {
  organization: 'University of Arizona',
  position: 'B.S.B.A in Management Information Systems',
  start: 'Aug 2008',
  end: 'May 2012',
  highlights: [
    'Minor in Computer Science',
    <>
      GPA: 3.72, <em>magna cum laude</em>
    </>,
  ],
};

export const focus: { label: string; items: string[] }[] = [
  { label: 'Embedded', items: ['Linux', 'Nerves', 'Elixir', 'Firmware architecture'] },
  { label: 'Wireless', items: ['Matter', 'Thread', 'Z-Wave'] },
  { label: 'Process', items: ['Hardware design', 'Product certification', 'Conformance testing'] },
];

export const links = [
  { label: 'ben@youngblood.dev', href: 'mailto:ben@youngblood.dev' },
  { label: 'github.com/bjyoungblood', href: 'https://github.com/bjyoungblood' },
  {
    label: 'linkedin.com/in/benyoungblood',
    href: 'https://www.linkedin.com/in/benyoungblood/',
  },
];
