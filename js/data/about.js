/*
 * ABOUT page content - the four hanging circles.
 *   label          tooltip shown on hover
 *   titleLines     big text on the circle (one string per line)
 *   subtitleLines  smaller text under the title
 *   panel          content of the info panel that opens on click
 *                  (t = title, p = paragraphs, l = bullet list)
 */

const ABOUT_ORBS = [
  {
    label: 'Introduction',
    titleLines: ['Introduction'],
    subtitleLines: ['Who I am'],
    panel: {
      t: 'Introduction',
      p: [
        'Enthusiastic and goal-oriented Computer Science and Engineering student specializing in AI & ML, passionate about technology, innovation, and continuous learning.',
        'A creative thinker with a problem-solving mindset.'
      ]
    }
  },
  {
    label: 'Technical background',
    titleLines: ['Technical', 'background'],
    subtitleLines: ['AI & ML'],
    panel: {
      t: 'Technical background',
      p: [
        'Specializing in AI & ML, with hands-on experience in developing AI/ML and software applications.'
      ],
      l: [
        'Machine Learning, Deep Learning, NLP, Computer Vision',
        'GenAI, RAG, AI Agents',
        'Internships in C++, web development and AI'
      ]
    }
  },
  {
    label: 'Goals',
    titleLines: ['Goals'],
    subtitleLines: ['Where next'],
    panel: {
      t: 'Professional goals',
      p: [
        'Eager to explore emerging technologies, transform ideas into practical solutions, and contribute to innovative projects.'
      ]
    }
  },
  {
    label: 'Soft skills',
    titleLines: ['SOFT SKILLS'],
    subtitleLines: ['Teamwork', 'Problem-Solving', 'Time Management', 'Self-Motivation'],
    panel: {
      t: 'Soft skills',
      l: ['Teamwork', 'Problem-Solving', 'Time Management', 'Self-Motivation & Initiative']
    }
  }
];
