(function () {
  const SESSION_KEY = 'lms_session_v1';
  const ATTEMPTS_KEY = 'lms_attempts_v1';

  function getSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function setSession(payload) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function login(email, password) {
    const data = window.LMS_DATA;
    const cred = data.demoCredentials;
    const user = data.findUserByEmail(email);
    const emailOk = user && email.trim().toLowerCase() === cred.email.toLowerCase();
    const passOk = password === cred.password;
    if (!emailOk || !passOk) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    setSession({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      schoolId: user.schoolId,
      at: Date.now(),
    });
    return { ok: true };
  }

  function logout() {
    clearSession();
  }

  function recordAttempt(entry) {
    try {
      const prev = JSON.parse(localStorage.getItem(ATTEMPTS_KEY) || '[]');
      prev.push({
        id: 'att-' + Date.now(),
        ...entry,
        at: Date.now(),
      });
      localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(prev));
    } catch {
      /* ignore */
    }
  }

  function getAttempts() {
    try {
      return JSON.parse(localStorage.getItem(ATTEMPTS_KEY) || '[]');
    } catch {
      return [];
    }
  }

  window.LMS_AUTH = {
    SESSION_KEY,
    getSession,
    setSession,
    login,
    logout,
    recordAttempt,
    getAttempts,
  };
})();
