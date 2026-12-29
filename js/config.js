/*
 * Site settings - the one place to edit your personal details and the list of pages.
 *
 * To add a new section/page:
 *   1. Add an entry to SECTIONS below (and a matching <a> in the nav of every .html page).
 *   2. Copy one of the existing .html pages and change data-section + the <title>.
 *   3. Create js/scenes/<your-scene>.js with a build function (see js/scenes/home.js for an example).
 */

const SITE = {
  name: 'Samiya Shaikh',
  email: 'samiyashaikh11605@gmail.com',
  phone: '7700064836',
  github: 'https://github.com/samiya1106',
  linkedin: 'https://www.linkedin.com/in/samiya-shaikh-40b76a279',

  // Your portrait (3:4 ratio) - put the file here, or use a full web address.
  portraitUrl: 'assets/photo.jpg'
};

/*
 * One entry per page, in navigation order. The position in this list is also the
 * section number used everywhere in the 3D code (Home = 0, About = 1, ...).
 *   id              value of <body data-section="..."> on that page
 *   label           text of the menu item
 *   page            the HTML file
 *   buildFunction   function that creates the 3D scene (defined in the scene file)
 *   layoutFunction  (grid pages only) function that re-arranges the cards on resize
 *   dataFiles       content files this page needs
 *   sceneFiles      scene scripts this page needs
 */
const SECTIONS = [
  {
    id: 'home',
    label: 'Home',
    page: 'index.html',
    buildFunction: 'buildHome',
    dataFiles: [],
    sceneFiles: ['scenes/home.js']
  },
  {
    id: 'about',
    label: 'About',
    page: 'about.html',
    buildFunction: 'buildAbout',
    dataFiles: ['data/about.js'],
    sceneFiles: ['scenes/about.js']
  },
  {
    id: 'education',
    label: 'Education',
    page: 'education.html',
    buildFunction: 'buildEducation',
    dataFiles: ['data/education.js'],
    sceneFiles: ['scenes/education.js']
  },
  {
    id: 'projects',
    label: 'Projects',
    page: 'projects.html',
    buildFunction: 'buildProjects',
    layoutFunction: 'layoutProjects',
    dataFiles: ['data/projects.js'],
    sceneFiles: ['scenes/grid-system.js', 'scenes/projects.js']
  },
  {
    id: 'skills',
    label: 'Skills',
    page: 'skills.html',
    buildFunction: 'buildSkills',
    layoutFunction: 'layoutSkills',
    dataFiles: ['data/skills.js'],
    sceneFiles: ['scenes/grid-system.js', 'scenes/skills.js']
  },
  {
    id: 'internships',
    label: 'Internships',
    page: 'internships.html',
    buildFunction: 'buildInternships',
    layoutFunction: 'layoutInternships',
    dataFiles: ['data/internships.js'],
    sceneFiles: ['scenes/grid-system.js', 'scenes/internships.js']
  },
  {
    id: 'contact',
    label: 'Contact',
    page: 'contact.html',
    buildFunction: 'buildContact',
    dataFiles: [],
    sceneFiles: ['scenes/contact.js']
  }
];

// Remembers the previous page so the next page can continue the transition.
const TRANSITION_KEY = 'portfolio:transition';
const INTRO_SEEN_KEY = 'portfolio:introSeen';

// Set after the loading screen has been shown once, so it never appears again in this session.
const LOADER_SEEN_KEY = 'portfolio:loaderSeen';
