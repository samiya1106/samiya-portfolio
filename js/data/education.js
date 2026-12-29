/*
 * EDUCATION page content - one object per building, listed from the top of the timeline to the bottom.
 *   label     text shown above the building
 *   building  which 3D building to draw: 'school', 'diploma' or 'degree'
 *   side      1 = right of the timeline, -1 = left of the timeline
 *   info      content of the info panel that opens on click
 *             (k = small heading, t = title, s = institution, l = bullet list)
 */

const EDUCATION = [
  {
    label: 'SCHOOL',
    building: 'school',
    side: 1,
    info: {
      k: 'Education · School',
      t: 'Secondary School (Class X)',
      s: 'Sumaiya High School & Jr College',
      l: [
        'Duration: 2009 – 2022',
        'Qualification: Secondary School (Class X)',
        'Score: 87.40% overall',
        'Strong performance in Mathematics, Science, and Computer Fundamentals'
      ]
    }
  },
  {
    label: 'DIPLOMA',
    building: 'diploma',
    side: -1,
    info: {
      k: 'Education · Diploma',
      t: 'Diploma in Computer Engineering',
      s: 'M.H. Saboo Siddik Polytechnic',
      l: [
        'Duration: 2022 – 2025',
        'Completed after 10th grade',
        'Score: 86.80%',
        'Performed well in technical subjects'
      ]
    }
  },
  {
    label: 'DEGREE',
    building: 'degree',
    side: 1,
    info: {
      k: 'Education · Degree',
      t: 'B.E. in Artificial Intelligence and Machine Learning',
      s: 'Anjuman-I-Islam’s Kalsekar Technical Campus',
      l: [
        'Duration: 2025 – Present',
        'Currently in 3rd year (direct second year entry)',
        'Building strong foundations in AI, Machine Learning, and programming'
      ]
    }
  }
];
