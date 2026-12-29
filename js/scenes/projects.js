/*
 * PROJECTS scene: a grid of 3D project cards. Content comes from data/projects.js.
 */

// Builds the Projects scene (background); the cards are created by layoutProjects().
function buildProjects() {
  const g3 = sectionGroups[3];
  addGradientRoom(
    g3,
    36,
    70,
    0x07121c,
    0xf2f5f8,
    0x0f2a40,
    0xe3ecf5,
    0x0e2236,
    0xe3ecf5,
    .15,
    .3,
    -34
  );
  layoutProjects();
}

// Lays out the project cards in rows of 3 (2 on tablets, 1 on phones).
function layoutProjects() {
  const g = sectionGroups[3];
  if (!slabGroups[3]) initGrid(3, g);
  const columns = columnsFor(3),
    PW = columns === 3 ? 6.4 : columns === 2 ? 6.8 : 5.4,
    PH = 8,
    W = columns * PW + (columns - 1) * .5,
    bp = bodyFontPx(W);
  layoutKeys[3] = columns + '|' + (innerWidth < 700);
  planGridLayout(3, PROJECTS.map(() => PH), columns, PW, .5).forEach((p, i) => {
    const project = PROJECTS[i];
    addCardSlab(
      slabGroups[3],
      3,
      p[0],
      p[1],
      PW,
      PH,
      {
        label: project.name,
        ih: 2.8,
        bp,
        img: 'assets/projects/project-' + (i + 1) + '.png',
        ph: 'Project screenshot: project-' + (i + 1) + '.png',
        btn: {
          k: 'Project links',
          t: project.name,
          s: 'Links',
          p: ['A project-specific repository link is not available yet. My GitHub profile has related work.'],
          a: [['GitHub profile', SITE.github]]
        },
        d: {
          kick: project.status,
          title: project.name,
          sub: project.subtitle,
          desc: project.description,
          rows: project.technologies ? [['Technologies', project.technologies]] : [],
          listH: 'Main features',
          list: project.features
        }
      }
    );
  });
}
