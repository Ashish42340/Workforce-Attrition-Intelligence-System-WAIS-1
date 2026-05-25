/* ==========================================================================
   WAIS — Workforce Attrition Intelligence System
   GitHub Pages Compatible Version
   ========================================================================== */

const sections = document.querySelectorAll('.section');
const navButtons = document.querySelectorAll('[data-target]');
const sidebarButtons = document.querySelectorAll('.sidebar-btn');

const predictionForm = document.getElementById('predictionForm');

const resultSection = document.getElementById('result');
const riskLevelEl = document.getElementById('riskLevel');
const riskProbabilityEl = document.getElementById('riskProbability');
const riskFactorsEl = document.getElementById('riskFactors');
const recommendationText = document.getElementById('recommendationText');

const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

const authMessage = document.getElementById('authMessage');

const tabButtons = document.querySelectorAll('.tab-btn');

const showSignup = document.getElementById('showSignup');
const showLogin = document.getElementById('showLogin');

const authNavButton = document.getElementById('authNavBtn');
const logoutBtn = document.getElementById('logoutBtn');

const userWelcome = document.getElementById('userWelcome');
const userSubtext = document.getElementById('userSubtext');

const latestPredictionSummary = document.getElementById('latestPredictionSummary');

const employeeRows = document.getElementById('employeeRows');

const totalEmployeesValue = document.getElementById('totalEmployeesValue');
const attritionRateValue = document.getElementById('attritionRateValue');
const highRiskValue = document.getElementById('highRiskValue');
const averageIncomeValue = document.getElementById('averageIncomeValue');

/* ==========================================================================
   3D CARD EFFECT
   ========================================================================== */

function initialize3DTilt() {
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();

      const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      const mouseY = (e.clientY - rect.top) / rect.height - 0.5;

      const rotateX = -mouseY * 8;
      const rotateY = mouseX * 8;

      card.style.transform =
        `perspective(1000px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         scale3d(1.015,1.015,1.015)`;

      card.style.transition = 'transform 0.08s ease-out';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform =
        'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';

      card.style.transition =
        'transform 0.5s cubic-bezier(0.25,0.8,0.25,1)';
    });
  });
}

/* ==========================================================================
   SECTION NAVIGATION
   ========================================================================== */

function updateActiveButtons(targetId) {
  document.querySelectorAll('[data-target]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === targetId);
  });

  document.querySelectorAll('.sidebar-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === targetId);
  });
}

function showSection(targetId) {
  sections.forEach(section => {
    section.classList.toggle(
      'active-section',
      section.id === targetId
    );
  });

  updateActiveButtons(targetId);

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

/* ==========================================================================
   AUTH MESSAGE
   ========================================================================== */

function setAuthMessage(message, type = 'info') {
  if (!authMessage) return;

  authMessage.textContent = message;
  authMessage.className = `auth-message ${type}`;

  authMessage.classList.remove('hide-message');
}

function clearAuthMessage() {
  if (authMessage) {
    authMessage.classList.add('hide-message');
  }
}

/* ==========================================================================
   AUTH TABS
   ========================================================================== */

function showAuthTab(tab) {
  tabButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });

  clearAuthMessage();

  if (tab === 'login') {
    loginForm.classList.add('active-form');
    loginForm.classList.remove('hide-form');

    signupForm.classList.add('hide-form');
    signupForm.classList.remove('active-form');
  } else {
    signupForm.classList.add('active-form');
    signupForm.classList.remove('hide-form');

    loginForm.classList.add('hide-form');
    loginForm.classList.remove('active-form');
  }
}

/* ==========================================================================
   USER SESSION
   ========================================================================== */

function currentUserEmail() {
  return localStorage.getItem('waisUserEmail');
}

function currentUserName() {
  return localStorage.getItem('waisUserName');
}

function setLoggedIn(user) {
  localStorage.setItem('waisUserEmail', user.email);
  localStorage.setItem('waisUserName', user.name);

  if (authNavButton) {
    const textSpan = authNavButton.querySelector('span');

    if (textSpan) {
      textSpan.textContent = 'Logout';
    }
  }

  if (logoutBtn) {
    logoutBtn.classList.remove('hide-btn');
  }
}

function setLoggedOut() {
  localStorage.removeItem('waisUserEmail');
  localStorage.removeItem('waisUserName');

  if (authNavButton) {
    const textSpan = authNavButton.querySelector('span');

    if (textSpan) {
      textSpan.textContent = 'Login';
    }
  }

  if (logoutBtn) {
    logoutBtn.classList.add('hide-btn');
  }
}

function logoutUser() {
  setLoggedOut();

  showSection('login');

  setAuthMessage(
    'Workspace session terminated.',
    'success'
  );
}

/* ==========================================================================
   PROTECTED ROUTES
   ========================================================================== */

function handleProtectedSection(targetId) {
  const protectedPaths = [
    'dashboard',
    'prediction',
    'result'
  ];

  if (
    protectedPaths.includes(targetId) &&
    !currentUserEmail()
  ) {
    showSection('login');

    showAuthTab('login');

    setAuthMessage(
      'Please login first.',
      'error'
    );

    return true;
  }

  return false;
}

/* ==========================================================================
   COUNTER ANIMATION
   ========================================================================== */

function animateCounter(el, endValue, prefix = '', suffix = '') {
  if (!el) return;

  let current = 0;

  const step = Math.ceil(endValue / 40);

  const timer = setInterval(() => {
    current += step;

    if (current >= endValue) {
      current = endValue;
      clearInterval(timer);
    }

    el.textContent =
      `${prefix}${current.toLocaleString()}${suffix}`;
  }, 16);
}

/* ==========================================================================
   DASHBOARD
   ========================================================================== */

function loadDashboard() {
  const email = currentUserEmail();

  if (!email) {
    setLoggedOut();
    return;
  }

  const users =
    JSON.parse(localStorage.getItem('waisUsers')) || [];

  const user = users.find(u => u.email === email);

  if (!user) {
    setLoggedOut();
    return;
  }

  setLoggedIn(user);

  if (userWelcome) {
    userWelcome.textContent =
      `Welcome back, ${user.name} 👋`;
  }

  if (userSubtext) {
    userSubtext.textContent =
      'Workspace Active · Local Storage';
  }

  animateCounter(totalEmployeesValue, 1470);
  animateCounter(attritionRateValue, 18, '', '%');
  animateCounter(highRiskValue, 64);
  animateCounter(averageIncomeValue, 6500, '$');

  if (latestPredictionSummary) {
    latestPredictionSummary.innerHTML =
      `<span class="risk-badge risk-medium">
        Medium Risk
      </span>
      · 72% probability`;
  }

  if (employeeRows) {
    employeeRows.innerHTML = `
      <tr>
        <td><strong>#1001</strong></td>
        <td>Sales</td>
        <td>Manager</td>
        <td>
          <span class="risk-badge risk-high">
            High
          </span>
        </td>
        <td><code>Overtime</code></td>
      </tr>

      <tr>
        <td><strong>#1002</strong></td>
        <td>HR</td>
        <td>Executive</td>
        <td>
          <span class="risk-badge risk-medium">
            Medium
          </span>
        </td>
        <td><code>Low Satisfaction</code></td>
      </tr>
    `;
  }
}

/* ==========================================================================
   NAVIGATION EVENTS
   ========================================================================== */

navButtons.forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();

    const target = event.currentTarget.dataset.target;

    if (!target) return;

    if (
      target === 'login' &&
      currentUserEmail()
    ) {
      logoutUser();
      return;
    }

    if (!handleProtectedSection(target)) {
      showSection(target);

      if (target === 'dashboard') {
        loadDashboard();
      }
    }
  });
});

sidebarButtons.forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();

    const target = event.currentTarget.dataset.target;

    if (!target) return;

    if (!handleProtectedSection(target)) {
      showSection(target);

      if (target === 'dashboard') {
        loadDashboard();
      }
    }
  });
});

/* ==========================================================================
   TAB SWITCH
   ========================================================================== */

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    showAuthTab(btn.dataset.tab);
  });
});

if (showSignup) {
  showSignup.addEventListener('click', () => {
    showAuthTab('signup');
  });
}

if (showLogin) {
  showLogin.addEventListener('click', () => {
    showAuthTab('login');
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', logoutUser);
}

/* ==========================================================================
   SIGNUP
   ========================================================================== */

if (signupForm) {
  signupForm.addEventListener('submit', event => {
    event.preventDefault();

    const name =
      document.getElementById('signupName')
      .value.trim();

    const email =
      document.getElementById('signupEmail')
      .value.trim()
      .toLowerCase();

    const password =
      document.getElementById('signupPassword')
      .value.trim();

    const confirm =
      document.getElementById('signupConfirm')
      .value.trim();

    if (!name || !email || !password || !confirm) {
      setAuthMessage(
        'All fields are required.',
        'error'
      );
      return;
    }

    if (password !== confirm) {
      setAuthMessage(
        'Passwords do not match.',
        'error'
      );
      return;
    }

    const users =
      JSON.parse(localStorage.getItem('waisUsers')) || [];

    const exists =
      users.find(u => u.email === email);

    if (exists) {
      setAuthMessage(
        'Account already exists.',
        'error'
      );
      return;
    }

    users.push({
      name,
      email,
      password
    });

    localStorage.setItem(
      'waisUsers',
      JSON.stringify(users)
    );

    setAuthMessage(
      'Signup successful!',
      'success'
    );

    showAuthTab('login');

    document.getElementById('loginEmail').value =
      email;
  });
}

/* ==========================================================================
   LOGIN
   ========================================================================== */

if (loginForm) {
  loginForm.addEventListener('submit', event => {
    event.preventDefault();

    const email =
      document.getElementById('loginEmail')
      .value.trim()
      .toLowerCase();

    const password =
      document.getElementById('loginPassword')
      .value.trim();

    const users =
      JSON.parse(localStorage.getItem('waisUsers')) || [];

    const user = users.find(
      u =>
        u.email === email &&
        u.password === password
    );

    if (!user) {
      setAuthMessage(
        'Invalid email or password.',
        'error'
      );
      return;
    }

    setLoggedIn(user);

    setAuthMessage(
      'Login successful!',
      'success'
    );

    loadDashboard();

    setTimeout(() => {
      showSection('dashboard');
    }, 500);
  });
}

/* ==========================================================================
   PREDICTION SYSTEM
   ========================================================================== */

if (predictionForm) {
  predictionForm.addEventListener('submit', event => {
    event.preventDefault();

    const data = {
      age: Number(document.getElementById('age').value),

      department:
        document.getElementById('department').value,

      jobRole:
        document.getElementById('jobRole').value,

      monthlyIncome:
        Number(document.getElementById('monthlyIncome').value),

      overtime:
        document.getElementById('overtime').value,

      jobSatisfaction:
        Number(document.getElementById('jobSatisfaction').value),

      workLifeBalance:
        Number(document.getElementById('workLifeBalance').value),

      yearsAtCompany:
        Number(document.getElementById('yearsAtCompany').value),

      distanceFromHome:
        Number(document.getElementById('distanceFromHome').value),

      maritalStatus:
        document.getElementById('maritalStatus').value
    };

    const score = calculateRiskScore(data);

    const risk = getRiskLevel(score);

    const probability =
      Math.min(
        98,
        Math.round((20 + score * 14) * 10) / 10
      );

    const factors =
      extractRiskFactors(data);

    const recommendation =
      buildRecommendation(
        risk,
        factors,
        data
      );

    riskLevelEl.textContent = risk;

    riskProbabilityEl.textContent =
      `${probability}%`;

    riskFactorsEl.innerHTML =
      factors.map(f => `<li>${f}</li>`).join('');

    recommendationText.textContent =
      recommendation;

    showSection('result');
  });
}

/* ==========================================================================
   RISK CALCULATIONS
   ========================================================================== */

function calculateRiskScore(v) {
  let score = 0;

  score += v.overtime === 'Yes' ? 2 : 0;

  score += v.jobSatisfaction <= 2
    ? 2
    : v.jobSatisfaction === 3
    ? 1
    : 0;

  score += v.workLifeBalance <= 2
    ? 2
    : v.workLifeBalance === 3
    ? 1
    : 0;

  score += v.yearsAtCompany < 2 ? 1 : 0;

  score += v.distanceFromHome > 15 ? 1 : 0;

  score += v.monthlyIncome < 4500 ? 1 : 0;

  return score;
}

function getRiskLevel(score) {
  if (score >= 6) return 'High';

  if (score >= 3) return 'Medium';

  return 'Low';
}

function extractRiskFactors(v) {
  const factors = [];

  if (v.overtime === 'Yes') {
    factors.push(
      'Overtime schedules are elevated.'
    );
  }

  if (v.jobSatisfaction <= 2) {
    factors.push(
      'Job satisfaction is low.'
    );
  }

  if (v.workLifeBalance <= 2) {
    factors.push(
      'Work-life balance is weak.'
    );
  }

  if (v.yearsAtCompany < 2) {
    factors.push(
      'Employee tenure is low.'
    );
  }

  if (v.monthlyIncome < 4500) {
    factors.push(
      'Compensation is below benchmark.'
    );
  }

  if (v.distanceFromHome > 15) {
    factors.push(
      'Long commute increases fatigue.'
    );
  }

  return factors.length
    ? factors
    : ['No significant risk factors found.'];
}

function buildRecommendation(risk, factors, v) {
  return `
    Employee is classified as ${risk} attrition risk.
    Improve engagement, work-life balance,
    compensation structure and reduce overtime pressure.
  `;
}

/* ==========================================================================
   APP START
   ========================================================================== */

showSection('landing');

showAuthTab('login');

initialize3DTilt();

if (currentUserEmail()) {
  loadDashboard();
}