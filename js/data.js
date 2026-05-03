/**
 * Demo dataset for LMS MVP — no backend.
 * Multi-school SAT / standardized test prep context.
 */
window.LMS_DATA = {
  schools: [
    { id: 'sch-riverside', name: 'Riverside Academy', region: 'California' },
    { id: 'sch-northfield', name: 'Northfield Prep', region: 'Massachusetts' },
    { id: 'sch-westlake', name: 'Westlake International', region: 'Texas' },
  ],

  /** Default login maps to first admin user */
  demoCredentials: {
    email: 'demo.admin@eduprep.io',
    password: 'demodemo',
  },

  users: [
    {
      id: 'usr-admin-1',
      name: 'Sam Rivera',
      email: 'demo.admin@eduprep.io',
      role: 'admin',
      schoolId: null,
      title: 'Program Director',
    },
    {
      id: 'usr-t-1',
      name: 'Jordan Lee',
      email: 'j.lee@riverside.edu',
      role: 'teacher',
      schoolId: 'sch-riverside',
      title: 'English / SAT Coach',
    },
    {
      id: 'usr-s-1',
      name: 'Maya Chen',
      email: 'm.chen@riverside.edu',
      role: 'student',
      schoolId: 'sch-riverside',
      grade: '11',
    },
    {
      id: 'usr-s-2',
      name: 'Ethan Brooks',
      email: 'e.brooks@northfield.edu',
      role: 'student',
      schoolId: 'sch-northfield',
      grade: '12',
    },
    {
      id: 'usr-t-2',
      name: 'Riley Kim',
      email: 'r.kim@westlake.edu',
      role: 'teacher',
      schoolId: 'sch-westlake',
      title: 'Test Prep Lead',
    },
    {
      id: 'usr-s-3',
      name: 'Priya Patel',
      email: 'p.patel@westlake.edu',
      role: 'student',
      schoolId: 'sch-westlake',
      grade: '10',
    },
  ],

  quizzes: [
    {
      id: 'quiz-reading-1',
      title: 'SAT Reading — Command of Evidence',
      topic: 'Reading',
      durationMinutes: 18,
      schoolId: null,
      description: 'Short practice set focused on evidence pairs and graph synthesis.',
      questions: [
        {
          id: 'q1',
          prompt:
            'A study found that students who outlined essays before drafting scored higher on coherence. Which choice best reflects the main claim?',
          choices: [
            'Outlining has no measurable effect on essay quality.',
            'Pre-writing strategies can improve the organization of student writing.',
            'Students dislike outlining but should do it anyway.',
            'Coherence is unrelated to planning time.',
          ],
          correctIndex: 1,
        },
        {
          id: 'q2',
          prompt:
            'The author quotes a historian to suggest that public archives are underfunded. What does the quotation primarily serve to do?',
          choices: [
            'Introduce a counterargument to the author’s thesis.',
            'Provide expert support for the claim about archive maintenance.',
            'Shift the passage’s focus to medieval history.',
            'Dismiss the role of digital preservation.',
          ],
          correctIndex: 1,
        },
        {
          id: 'q3',
          prompt:
            'Based on the figure (hypothetical): average SAT ERW scores rose slightly from 520 to 535 over five years. Which conclusion is best supported?',
          choices: [
            'Scores declined steadily across all demographics.',
            'The data suggest a modest upward trend in average ERW scores.',
            'The figure proves causation from a new curriculum.',
            'Participation rates are unchanged nationwide.',
          ],
          correctIndex: 1,
        },
      ],
    },
    {
      id: 'quiz-writing-1',
      title: 'SAT Writing — Standard English Conventions',
      topic: 'Writing',
      durationMinutes: 15,
      schoolId: null,
      description: 'Agreement, punctuation, and concise expression.',
      questions: [
        {
          id: 'w1',
          prompt: 'Choose the best revision: "Neither the coach nor the players was ready for the match."',
          choices: [
            'Neither the coach nor the players were ready for the match.',
            'Neither the coach nor the players was ready for the match.',
            'Neither the coach or the players were ready for the match.',
            'Neither the coaches nor the player was ready for the match.',
          ],
          correctIndex: 0,
        },
        {
          id: 'w2',
          prompt: 'Which option correctly uses a comma with an introductory phrase?',
          choices: [
            'After the bell rang the students left quickly.',
            'After the bell rang, the students left quickly.',
            'After the bell rang; the students left quickly.',
            'After, the bell rang the students left quickly.',
          ],
          correctIndex: 1,
        },
        {
          id: 'w3',
          prompt: 'Which choice is most concise and grammatically sound?',
          choices: [
            'The reason she was late was because traffic was bad.',
            'She was late due to the fact that there was traffic.',
            'She was late because traffic was heavy.',
            'Being that traffic was bad, she was late.',
          ],
          correctIndex: 2,
        },
      ],
    },
    {
      id: 'quiz-math-1',
      title: 'SAT Math — Problem Solving (Heart of Algebra)',
      topic: 'Math',
      durationMinutes: 20,
      schoolId: null,
      description: 'Linear relationships and interpretation — lightweight sample.',
      questions: [
        {
          id: 'm1',
          prompt:
            'A tutoring plan costs a $40 registration fee plus $30 per session. Which equation gives total cost C for s sessions?',
          choices: ['C = 40s + 30', 'C = 30s + 40', 'C = 70s', 'C = 30(s + 40)'],
          correctIndex: 1,
        },
        {
          id: 'm2',
          prompt: 'If 3x − 7 = 14, what is x?',
          choices: ['5', '6', '7', '9'],
          correctIndex: 2,
        },
        {
          id: 'm3',
          prompt:
            'A line passes through (0, 2) and (4, 10). What is the slope?',
          choices: ['1/2', '2', '4', '8'],
          correctIndex: 1,
        },
      ],
    },
  ],
};

window.LMS_DATA.findUserByEmail = function (email) {
  const e = (email || '').trim().toLowerCase();
  return window.LMS_DATA.users.find((u) => u.email.toLowerCase() === e) || null;
};

window.LMS_DATA.getSchool = function (id) {
  return window.LMS_DATA.schools.find((s) => s.id === id) || null;
};
