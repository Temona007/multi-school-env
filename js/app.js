(function () {
  var DATA = window.LMS_DATA;
  var AUTH = window.LMS_AUTH;

  function requireAuth() {
    var s = AUTH.getSession();
    if (!s) {
      window.location.href = 'index.html';
      return null;
    }
    return s;
  }

  function el(html) {
    var d = document.createElement('div');
    d.innerHTML = html.trim();
    return d.firstChild;
  }

  function escapeHtml(s) {
    if (s == null) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function userById(id) {
    return DATA.users.find(function (u) {
      return u.id === id;
    });
  }

  function parseRoute() {
    var h = (window.location.hash || '#dashboard').replace(/^#/, '');
    var parts = h.split('/').filter(Boolean);
    return { name: parts[0] || 'dashboard', id: parts[1] || null };
  }

  function setActiveNav(name) {
    document.querySelectorAll('.nav-link').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-route') === name);
    });
  }

  function renderDashboard(session) {
    var u = userById(session.userId);
    var schoolCount = DATA.schools.length;
    var quizCount = DATA.quizzes.length;
    var attempts = AUTH.getAttempts();
    var userAttempts = attempts.filter(function (a) {
      return a.userId === session.userId;
    });
    var completed = userAttempts.length;

    var html =
      '<header class="main-header animate-in">' +
      '<h1>Hello, ' +
      escapeHtml(session.name.split(' ')[0]) +
      '</h1>' +
      '<p>Overview of programs, schools, and your recent practice.</p>' +
      '</header>' +
      '<div class="grid-cards">' +
      '<article class="card animate-in animate-delay-1">' +
      '<div class="card-kicker">Network</div>' +
      '<h3>Schools onboard</h3>' +
      '<p>Partner schools active in this demo environment.</p>' +
      '<div class="card-footer"><span class="pill">' +
      schoolCount +
      ' schools</span><button type="button" class="link-btn" data-go="users">View directory</button></div>' +
      '</article>' +
      '<article class="card animate-in animate-delay-2">' +
      '<div class="card-kicker">Content</div>' +
      '<h3>Practice quizzes</h3>' +
      '<p>SAT-style reading, writing, and math sample sets.</p>' +
      '<div class="card-footer"><span class="pill">' +
      quizCount +
      ' quizzes</span><button type="button" class="link-btn" data-go="quizzes">Browse</button></div>' +
      '</article>' +
      '<article class="card animate-in animate-delay-3">' +
      '<div class="card-kicker">You</div>' +
      '<h3>Your completions</h3>' +
      '<p>Attempts saved locally in this browser for reporting.</p>' +
      '<div class="card-footer"><span class="pill accent">' +
      completed +
      ' completed</span><button type="button" class="link-btn" data-go="reports">Open reports</button></div>' +
      '</article>' +
      '</div>';

    if (u && u.role === 'admin') {
      html +=
        '<div class="table-wrap" style="margin-top:28px">' +
        '<div class="table-toolbar"><strong>Schools</strong><span class="pill">Demo data</span></div>' +
        '<table class="data-table"><thead><tr><th>School</th><th>Region</th><th>Enrollment (demo)</th></tr></thead><tbody>' +
        DATA.schools
          .map(function (s) {
            var n = DATA.users.filter(function (x) {
              return x.schoolId === s.id && x.role === 'student';
            }).length;
            return (
              '<tr><td>' +
              escapeHtml(s.name) +
              '</td><td>' +
              escapeHtml(s.region) +
              '</td><td>' +
              n +
              ' students</td></tr>'
            );
          })
          .join('') +
        '</tbody></table></div>';
    }

    return html;
  }

  function renderQuizzes() {
    var cards = DATA.quizzes
      .map(function (q, i) {
        var delay = i < 3 ? ' animate-in animate-delay-' + (i + 1) : ' animate-in';
        return (
          '<article class="card' +
          delay +
          '">' +
          '<div class="card-kicker">' +
          escapeHtml(q.topic) +
          '</div>' +
          '<h3>' +
          escapeHtml(q.title) +
          '</h3>' +
          '<p>' +
          escapeHtml(q.description) +
          '</p>' +
          '<div class="card-footer">' +
          '<span class="pill">' +
          q.questions.length +
          ' questions · ' +
          q.durationMinutes +
          ' min</span>' +
          '<button type="button" class="link-btn" data-quiz="' +
          escapeHtml(q.id) +
          '">Start</button>' +
          '</div></article>'
        );
      })
      .join('');

    return (
      '<header class="main-header animate-in">' +
      '<h1>Quizzes</h1>' +
      '<p>Timed-style practice for SAT Reading, Writing, and Math.</p>' +
      '</header>' +
      '<div class="grid-cards">' +
      cards +
      '</div>'
    );
  }

  function renderUsers() {
    var rows = DATA.users
      .map(function (u) {
        var school = u.schoolId ? DATA.getSchool(u.schoolId) : null;
        var schoolLabel = school ? school.name : '— All schools';
        return (
          '<tr>' +
          '<td>' +
          escapeHtml(u.name) +
          '<div style="font-size:12px;color:var(--text-secondary)">' +
          escapeHtml(u.email) +
          '</div></td>' +
          '<td><span class="badge badge-' +
          escapeHtml(u.role) +
          '">' +
          escapeHtml(u.role) +
          '</span></td>' +
          '<td>' +
          escapeHtml(schoolLabel) +
          '</td>' +
          '<td>' +
          escapeHtml(u.title || u.grade || '—') +
          '</td></tr>'
        );
      })
      .join('');

    return (
      '<header class="main-header animate-in">' +
      '<h1>Users</h1>' +
      '<p>Demo roster across schools (read-only for MVP).</p>' +
      '</header>' +
      '<div class="table-wrap">' +
      '<div class="table-toolbar"><strong>Directory</strong><span class="pill">Demo data</span></div>' +
      '<table class="data-table"><thead><tr><th>Name</th><th>Role</th><th>School</th><th>Detail</th></tr></thead><tbody>' +
      rows +
      '</tbody></table></div>'
    );
  }

  function renderReports(session) {
    var attempts = AUTH.getAttempts();
    var myAttempts = attempts.filter(function (a) {
      return a.userId === session.userId;
    });
    var total = myAttempts.length;
    var avg =
      total === 0
        ? 0
        : myAttempts.reduce(function (acc, a) {
            return acc + (a.score / a.total) * 100;
          }, 0) / total;

    var byQuiz = {};
    myAttempts.forEach(function (a) {
      if (!byQuiz[a.quizId]) byQuiz[a.quizId] = { sum: 0, n: 0, title: a.quizTitle };
      byQuiz[a.quizId].sum += (a.score / a.total) * 100;
      byQuiz[a.quizId].n += 1;
    });

    var maxPct = 0;
    Object.keys(byQuiz).forEach(function (k) {
      var v = byQuiz[k];
      v.avg = v.sum / v.n;
      if (v.avg > maxPct) maxPct = v.avg;
    });
    if (maxPct === 0) maxPct = 100;

    var bars = Object.keys(byQuiz)
      .map(function (k) {
        var v = byQuiz[k];
        var w = Math.round((v.avg / maxPct) * 100);
        return (
          '<div class="bar-item">' +
          '<label><span>' +
          escapeHtml(v.title) +
          '</span><span>' +
          Math.round(v.avg) +
          '% avg</span></label>' +
          '<div class="bar-track"><div class="bar-fill" style="width:' +
          w +
          '%"></div></div></div>'
        );
      })
      .join('');

    var empty =
      total === 0
        ? '<div class="empty-state"><strong>No attempts yet</strong>Complete a quiz to see trends here.</div>'
        : '<div class="bar-list">' + bars + '</div>';

    return (
      '<header class="main-header animate-in">' +
      '<h1>Reports</h1>' +
      '<p>Personal progress from quizzes completed in this browser.</p>' +
      '</header>' +
      '<div class="stats-row">' +
      '<div class="stat-card animate-in animate-delay-1"><div class="val">' +
      total +
      '</div><div class="lbl">Attempts</div></div>' +
      '<div class="stat-card animate-in animate-delay-2"><div class="val">' +
      (total ? Math.round(avg) + '%' : '—') +
      '</div><div class="lbl">Average score</div></div>' +
      '<div class="stat-card animate-in animate-delay-3"><div class="val">' +
      DATA.quizzes.length +
      '</div><div class="lbl">Available quizzes</div></div>' +
      '</div>' +
      '<div class="table-wrap">' +
      '<div class="table-toolbar"><strong>By quiz</strong><span class="pill">Local storage</span></div>' +
      '<div style="padding:20px">' +
      empty +
      '</div></div>'
    );
  }

  function renderQuizTake(quizId, session) {
    var quiz = DATA.quizzes.find(function (q) {
      return q.id === quizId;
    });
    if (!quiz) {
      return '<p>Quiz not found.</p>';
    }

    var wrapId = 'quiz-run';
    var html =
      '<div id="' +
      wrapId +
      '" class="quiz-layout">' +
      '<header class="main-header">' +
      '<h1>' +
      escapeHtml(quiz.title) +
      '</h1>' +
      '<p>' +
      escapeHtml(quiz.description) +
      '</p>' +
      '</header>' +
      '<div class="quiz-progress"><div class="quiz-progress-bar" id="quiz-progress-bar" style="width:0%"></div></div>' +
      '<form id="quiz-form">';

    quiz.questions.forEach(function (q, qi) {
      html += '<div class="question-block page-enter" data-qidx="' + qi + '">';
      html += '<h2>Q' + (qi + 1) + '. ' + escapeHtml(q.prompt) + '</h2>';
      q.choices.forEach(function (c, ci) {
        var id = 'q' + qi + '-c' + ci;
        html +=
          '<label class="choice" for="' +
          id +
          '">' +
          '<input type="radio" name="q' +
          qi +
          '" id="' +
          id +
          '" value="' +
          ci +
          '" required />' +
          '<span>' +
          escapeHtml(c) +
          '</span></label>';
      });
      html += '</div>';
    });

    html +=
      '<div class="quiz-actions">' +
      '<button type="button" class="btn btn-secondary" id="quiz-cancel">Back</button>' +
      '<button type="submit" class="btn btn-primary">Submit answers</button>' +
      '</div></form></div>';

    return html;
  }

  function bindQuizForm(quizId, session, root) {
    var quiz = DATA.quizzes.find(function (q) {
      return q.id === quizId;
    });
    var form = root.querySelector('#quiz-form');
    var bar = root.querySelector('#quiz-progress-bar');

    function updateProgress() {
      if (!bar || !form) return;
      var total = quiz.questions.length;
      var answered = 0;
      for (var i = 0; i < total; i++) {
        if (form.querySelector('input[name="q' + i + '"]:checked')) answered++;
      }
      bar.style.width = Math.round((answered / total) * 100) + '%';
    }

    form.querySelectorAll('.choice input').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var block = inp.closest('.question-block');
        var lab = inp.closest('.choice');
        if (block) {
          block.querySelectorAll('.choice').forEach(function (c) {
            c.classList.remove('selected');
          });
        }
        if (lab) lab.classList.add('selected');
        updateProgress();
      });
    });

    form.querySelector('#quiz-cancel').addEventListener('click', function () {
      window.location.hash = '#quizzes';
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var score = 0;
      quiz.questions.forEach(function (q, i) {
        var sel = form.querySelector('input[name="q' + i + '"]:checked');
        if (sel && Number(sel.value) === q.correctIndex) score++;
      });
      var total = quiz.questions.length;
      AUTH.recordAttempt({
        quizId: quiz.id,
        quizTitle: quiz.title,
        userId: session.userId,
        schoolId: session.schoolId,
        score: score,
        total: total,
      });

      var pct = Math.round((score / total) * 100);
      var result =
        '<div class="quiz-layout page-enter">' +
        '<div class="result-banner">' +
        '<h2>Well done</h2>' +
        '<p>You scored <strong>' +
        score +
        ' / ' +
        total +
        '</strong> (' +
        pct +
        '%).</p>' +
        '</div>' +
        '<div class="quiz-actions" style="justify-content:flex-start">' +
        '<button type="button" class="btn btn-primary" id="again">Take another</button>' +
        '<button type="button" class="btn btn-secondary" id="to-reports">View reports</button>' +
        '</div></div>';

      root.innerHTML = result;
      root.querySelector('#again').addEventListener('click', function () {
        window.location.hash = '#quizzes';
      });
      root.querySelector('#to-reports').addEventListener('click', function () {
        window.location.hash = '#reports';
      });
    });

    updateProgress();
  }

  function render(session) {
    var route = parseRoute();
    var content = document.getElementById('app-content');
    var name = route.name;

    if (name === 'quiz' && route.id) {
      setActiveNav('quizzes');
      content.innerHTML = renderQuizTake(route.id, session);
      bindQuizForm(route.id, session, content);
      return;
    }

    setActiveNav(name === 'dashboard' ? 'dashboard' : name);

    if (name === 'dashboard') content.innerHTML = renderDashboard(session);
    else if (name === 'quizzes') content.innerHTML = renderQuizzes();
    else if (name === 'users') content.innerHTML = renderUsers();
    else if (name === 'reports') content.innerHTML = renderReports(session);
    else {
      setActiveNav('dashboard');
      window.location.hash = '#dashboard';
      content.innerHTML = renderDashboard(session);
    }

    content.querySelectorAll('[data-go]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.location.hash = '#' + btn.getAttribute('data-go');
      });
    });
    content.querySelectorAll('[data-quiz]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.location.hash = '#quiz/' + btn.getAttribute('data-quiz');
      });
    });
  }

  function boot() {
    var session = requireAuth();
    if (!session) return;

    var u = userById(session.userId);
    var initials = session.name
      .split(' ')
      .map(function (x) {
        return x[0];
      })
      .join('')
      .slice(0, 2)
      .toUpperCase();
    document.getElementById('nav-avatar').textContent = initials;
    document.getElementById('nav-name').textContent = session.name;
    document.getElementById('nav-role').textContent = u ? u.role : session.role;

    document.getElementById('btn-logout').addEventListener('click', function () {
      AUTH.logout();
      window.location.href = 'index.html';
    });

    window.addEventListener('hashchange', function () {
      render(AUTH.getSession());
    });

    render(session);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
