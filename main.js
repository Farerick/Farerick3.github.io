


// Modo oscuro
document.getElementById('toggleDarkMode').addEventListener('click', function() {
  document.body.classList.toggle('dark-mode');
  
});

// Validación de formularios (login, registro, contacto)
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', function(e) {
    let valid = true;
    this.querySelectorAll('[required]').forEach(input => {
      if (!input.value.trim()) {
        input.classList.add('is-invalid');
        valid = false;
      } else {
        input.classList.remove('is-invalid');
      }
    });
    if (!valid) e.preventDefault();
  });
});

// Mini Blog
const blogForm = document.getElementById('blogForm');
if (blogForm) {
  blogForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('blogTitle').value.trim();
    const content = document.getElementById('blogContent').value.trim();
    if (!title || !content) return;
    const post = document.createElement('div');
    post.className = 'card mb-3';
    post.innerHTML = `<div class="card-body"><h5 class="card-title">${title}</h5><p class="card-text">${content}</p></div>`;
    document.getElementById('blogPosts').prepend(post);
    this.reset();
  });
}

// MiniPaint
const canvas = document.getElementById('paintCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let painting = false, erasing = false;
  function start(e) { painting = true; draw(e); }
  function end() { painting = false; ctx.beginPath(); }
  function draw(e) {
    if (!painting) return;
    ctx.lineWidth = document.getElementById('paintSize').value;
    ctx.lineCap = 'round';
    ctx.strokeStyle = erasing ? '#fff' : document.getElementById('paintColor').value;
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  }
  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mouseup', end);
  canvas.addEventListener('mouseout', end);
  canvas.addEventListener('mousemove', draw);
  document.getElementById('clearPaint').onclick = () => { ctx.clearRect(0,0,canvas.width,canvas.height); };
  document.getElementById('erasePaint').onclick = () => { erasing = !erasing; };
  document.getElementById('savePaint').onclick = () => {
    const link = document.getElementById('downloadPaint');
    link.href = canvas.toDataURL();
    link.download = 'minipaint.png';
    link.click();
  };
}
