const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const savedTheme = localStorage.getItem('ayesha-portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
function updateThemeIcon(){ themeIcon.textContent = root.dataset.theme === 'dark' ? '☼' : '☾'; themeToggle.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); }
updateThemeIcon();
themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('ayesha-portfolio-theme', root.dataset.theme);
  updateThemeIcon();
});

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false');
}));

const filterButtons = [...document.querySelectorAll('.filter-btn')];
const projectCards = [...document.querySelectorAll('.project-card')];
filterButtons.forEach(btn => btn.addEventListener('click', () => {
  filterButtons.forEach(b => b.classList.toggle('active', b === btn));
  const filter = btn.dataset.filter;
  projectCards.forEach(card => card.classList.toggle('hidden', filter !== 'all' && !card.dataset.category.split(' ').includes(filter)));
}));

const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalType = document.getElementById('modalType');
const modalDescription = document.getElementById('modalDescription');
const modalTags = document.getElementById('modalTags');
const modalClose = document.getElementById('modalClose');
let previousFocus = null;
function openProject(card) {
  previousFocus = document.activeElement;
  modalTitle.textContent = card.dataset.title;
  modalType.textContent = card.dataset.type;
  modalDescription.textContent = card.dataset.description;
  modalTags.replaceChildren();
  card.dataset.tags.split('|').forEach(tag => { const el = document.createElement('span'); el.textContent = tag; modalTags.appendChild(el); });
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; modalClose.focus();
}
function closeProject() { modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; if(previousFocus) previousFocus.focus(); }
document.querySelectorAll('.project-open').forEach(btn => btn.addEventListener('click', () => openProject(btn.closest('.project-card'))));
modalClose.addEventListener('click', closeProject);
modal.addEventListener('click', e => { if(e.target === modal) closeProject(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape' && modal.classList.contains('open')) closeProject(); });

const toast = document.getElementById('toast');
let toastTimeout;
function showToast(message){ toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimeout); toastTimeout = setTimeout(()=>toast.classList.remove('show'),2300); }
document.getElementById('copyEmail').addEventListener('click', async e => {
  const email = e.currentTarget.dataset.email;
  try { await navigator.clipboard.writeText(email); showToast('Email copied to clipboard'); }
  catch { showToast('Email: ' + email); }
});
document.getElementById('year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
}, {threshold:0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const typingNode = document.getElementById('typingWord');
if (typingNode) {
  const phrases = ['digital experiences.', 'thoughtful interfaces.', 'creative solutions.'];
  let pi = 0, ci = phrases[0].length, deleting = false;
  function typePhrase() {
    const phrase = phrases[pi];
    if (!deleting) { ci++; typingNode.textContent = phrase.slice(0, ci); if (ci >= phrase.length) { deleting = true; setTimeout(typePhrase, 1400); return; } }
    else { ci--; typingNode.textContent = phrase.slice(0, ci); if (ci <= 0) { deleting = false; pi = (pi + 1) % phrases.length; } }
    setTimeout(typePhrase, deleting ? 42 : 72);
  }
  setTimeout(() => { deleting = true; typePhrase(); }, 2600);
}
const showCodeButton = document.getElementById('showCode');
const codeSample = document.getElementById('codeSample');
const codeSnippets = {
'Tic-Tac-Toe Game': '// Illustrative C++ game loop\nwhile (gameRunning) {\n  displayBoard(board);\n  Move move = getPlayerMove();\n  if (isValidMove(board, move)) {\n    board[move.row][move.col] = currentPlayer;\n    checkGameState(board);\n  }\n}',
'Student Management System': '// Illustrative record search\nStudent* findStudent(vector<Student>& students, int id) {\n  for (auto& student : students) {\n    if (student.id == id) return &student;\n  }\n  return nullptr;\n}',
'Library Management System': '// Illustrative book issue action\nbool issueBook(Book& book, Student& student) {\n  if (!book.isAvailable) return false;\n  book.isAvailable = false;\n  student.issuedBooks.push_back(book.id);\n  return true;\n}',
'Hospital Management System': '// Illustrative C++ patient record\nclass Patient {\npublic:\n  string name;\n  string diagnosis;\n  double bill;\n  virtual void displayRecord() const;\n};',
'JavaScript Calculator': '// Illustrative JavaScript calculation\nfunction calculate(a, operator, b) {\n  if (operator === "+") return a + b;\n  if (operator === "-") return a - b;\n  if (operator === "×") return a * b;\n  if (operator === "÷" && b !== 0) return a / b;\n  return "Invalid operation";\n}',
'Responsive Image Gallery': '// Illustrative gallery filter\nfunction filterImages(category) {\n  document.querySelectorAll(".gallery-item").forEach(item => {\n    item.hidden = category !== "all" && item.dataset.category !== category;\n  });\n}'
};
if (showCodeButton && codeSample) showCodeButton.addEventListener('click', () => {
  const title = modalTitle.textContent;
  codeSample.querySelector('code').textContent = codeSnippets[title] || '// Example only — add your verified project source here.\nconst project = { title: ' + JSON.stringify(title) + ', status: "learning project" };';
  codeSample.hidden = !codeSample.hidden;
  showCodeButton.innerHTML = codeSample.hidden ? 'View sample code <span>⌘</span>' : 'Hide sample code <span>−</span>';
});
