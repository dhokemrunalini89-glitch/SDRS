(function () {
  const landingPage = document.getElementById('landingPage');
  const mainApp = document.getElementById('mainApp');
  const startAppBtn = document.getElementById('startAppBtn');

  const form = document.getElementById('disasterForm');
  const clearFormBtn = document.getElementById('clearFormBtn');
  const alarm = document.getElementById('alarmSound');
  const shareBtn = document.getElementById('shareBtn');
  const reportsList = document.getElementById('reportsList');

  let reports = [];

  // 🔴 Start app from landing
  startAppBtn.addEventListener('click', () => {
    landingPage.style.display = 'none';
    mainApp.style.display = 'block';
  });

  // 📌 Load saved reports from localStorage
  function loadReports() {
    const saved = localStorage.getItem('resqReports');
    if (saved) {
      reports = JSON.parse(saved);
      reportsList.innerHTML = '';
      reports.forEach(r => renderReport(r));
    }
  }

  // 📌 Save reports to localStorage
  function saveReports() {
    localStorage.setItem('resqReports', JSON.stringify(reports));
  }

  // 🚨 Send report to Rescue Info tab
  function sendToRescueTeam(report) {
    reports.unshift(report);
    saveReports();
    renderReport(report, true);
    playAlarm();
  }

  // Render a report card
  function renderReport(report, prepend = false) {
    const card = document.createElement('div');
    card.className = 'report-card';
    card.innerHTML = `
      <h3>🚨 Report #${report.id}</h3>
      <p><b>👤 Name:</b> ${report.name}</p>
      <p><b>📍 Location:</b> ${report.location}</p>
      <p><b>🌪️ Type:</b> ${report.type}</p>
      <p><b>📝 Details:</b> ${report.details}</p>
      <p><b>⏰ Time:</b> ${new Date(report.time).toLocaleString()}</p>
    `;
    if (reportsList.querySelector('p')) {
      reportsList.innerHTML = '';
    }
    if (prepend) {
      reportsList.prepend(card);
    } else {
      reportsList.appendChild(card);
    }
  }

  // 🔊 Alarm sound
  function playAlarm() {
    if (alarm) {
      alarm.currentTime = 0;
      alarm.play().catch(() => console.warn("Alarm sound blocked by browser"));
    }
  }

  // 📋 Handle form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const report = {
      id: Date.now(),
      name: document.getElementById('name').value,
      location: document.getElementById('location').value,
      type: document.getElementById('type').value,
      details: document.getElementById('details').value,
      time: new Date().toISOString()
    };
    sendToRescueTeam(report);
    form.reset();
    alert("✅ Your report has been sent to the Rescue Team.");
  });

  // 🧹 Clear form
  clearFormBtn.addEventListener('click', () => form.reset());

  // 📲 Share app
  shareBtn.addEventListener('click', async () => {
    const shareData = {
      title: "ResQnet",
      text: "📲 Install ResQnet app for emergency help!",
      url: window.location.href
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.warn("Share cancelled:", err);
      }
    } else {
      alert("Copy this link and share:\n" + window.location.href);
    }
  });

  // Load saved reports on page start
  loadReports();
})();
