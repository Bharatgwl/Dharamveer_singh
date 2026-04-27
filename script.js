// ── Mobile Hamburger ──
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ── Contact Form ──
function submitForm() {
  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value.trim();
  const msg = document.getElementById('fmessage').value.trim();

  if (!name || !email || !msg) {
    alert('Please fill in Name, Email, and Message.');
    return;
  }
  // Simple email check
  if (!/\S+@\S+\.\S+/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  const toast = document.getElementById('toast');
  toast.style.display = 'block';
  // Clear form
  ['fname', 'femail', 'fsubject', 'fmessage'].forEach(id => document.getElementById(id).value = '');
  setTimeout(() => toast.style.display = 'none', 5000);
}

// ── Cyber Quiz ──
function checkAnswer(btn, correct) {
  const opts = document.querySelectorAll('.quiz-opt');
  opts.forEach(o => o.disabled = true);
  const result = document.getElementById('qResult');
  result.style.display = 'block';

  if (correct) {
    btn.classList.add('correct');
    result.style.color = 'var(--accent3)';
    result.textContent = '✅ Correct! Always call your bank directly — never click links in suspicious emails.';
  } else {
    btn.classList.add('wrong');
    // Highlight correct
    opts[1].classList.add('correct');
    result.style.color = '#f87171';
    result.textContent = '❌ Wrong! The correct answer is B — always verify directly with your bank.';
  }
}

// ── Highlight active nav link based on current page ──
document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
});
