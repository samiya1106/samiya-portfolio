/*
 * INTERNSHIPS scene: full-width cards, details on the left and the certificate on the right.
 * Content comes from data/internships.js.
 */

// Builds the Internships scene background.
function buildInternships() {
  const g5 = sectionGroups[5];
  addGradientRoom(
    g5,
    36,
    70,
    0x0c2033,
    0xffffff,
    0x14405f,
    0xe9eff6,
    0x10293f,
    0xe8edf3,
    .12,
    .15,
    -34
  );

  layoutInternships();
}

// Lays out one full-width card per internship: details on the left, certificate on the right.
function layoutInternships() {
  const g = sectionGroups[5];
  if (!slabGroups[5]) initGrid(5, g);
  const m = innerWidth < 700,
    IW = m ? 5.4 : 13.4,
    IH = m ? 8.2 : 4.8,
    bp = bodyFontPx(IW, m ? 13.5 : 15);
  layoutKeys[5] = (m ? 1 : 0) + '';
  planGridLayout(5, INTERNSHIPS.map(() => IH), 1, IW, .6).forEach((p, i) => {
    const internship = INTERNSHIPS[i];
    addCardSlab(
      slabGroups[5],
      5,
      p[0],
      p[1],
      IW,
      IH,
      {
        style: 'i',
        label: internship.title,
        split: !m,
        ih: 3,
        bp,
        img: 'assets/certificates/certificate-' + (i + 1) + '.png',
        ph: 'Certificate: certificate-' + (i + 1) + '.png',
        d: {
          kick: 'Internship',
          title: internship.title,
          sub: internship.company,
          rows: [['Company', internship.company], ['Duration', internship.duration]],
          listH: 'Responsibilities',
          list: internship.details
        }
      }
    );
  });
}
