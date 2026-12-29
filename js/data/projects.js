/*
 * PROJECTS page content - one object per project card.
 *   name          card title
 *   subtitle      short line under the title
 *   description   one-sentence summary
 *   status        small label above the title (e.g. "Currently building")
 *   features      bullet list shown under "Main features"
 *   technologies  leave '' if you have nothing to show; the row is then hidden
 * Screenshots are read from assets/projects/project-1.png, project-2.png ... (same order).
 */

const PROJECTS = [
  {
    name: 'DriveGuard AI',
    subtitle: 'Driver Monitoring & Safety System',
    description: 'A driver monitoring and safety system.',
    status: 'Currently building',
    features: [
      'Drowsiness and yawning detection',
      'Head-direction and driver-absence detection',
      'Hardware alerts and motor control'
    ],
    technologies: ''
  },
  {
    name: 'SIH – NTRO Forensics',
    subtitle: 'CCTV forensic analysis platform',
    description: 'A CCTV forensic analysis platform.',
    status: 'Currently contributing',
    features: [
      'Evidence management',
      'Video analysis',
      'Chain-of-custody tracking',
      'Legal reports'
    ],
    technologies: ''
  },
  {
    name: 'Smart Moderator',
    subtitle: 'Automated OMR Evaluation',
    description: 'An application that evaluates OMR sheets.',
    status: 'Built, working application',
    features: [
      'Detects marked answers on OMR sheets',
      'Evaluates MCQ responses automatically',
      'Calculates scores'
    ],
    technologies: ''
  },
  {
    name: 'AI Study Buddy',
    subtitle: 'Smart Tutor AI',
    description: 'A Gemini-powered learning application.',
    status: 'Developed',
    features: ['Interactive web interface', 'AI-assisted student learning'],
    technologies: 'Gemini, web interface'
  },
  {
    name: 'Sentiment Analysis',
    subtitle: 'Text analysis with NLP',
    description: 'A web application for sentiment-related text analysis.',
    status: 'Developed',
    features: ['Processes text using NLP techniques'],
    technologies: 'NLP techniques, web application'
  }
];
