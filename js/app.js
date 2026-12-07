function showScreen(id, btn) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
}

function toggleGlossary() {
  const box = document.getElementById('glossary-box');
  box.style.display = box.style.display === 'block' ? 'none' : 'block';
}

function postularUnClic(btnId, puesto) {
  const btn = document.getElementById(btnId);
  btn.disabled = true;
  btn.textContent = '✓ Postulación registrada (Comprobante #CE-2026)';
  notify('¡Listo! Tu CV fue enviado a ' + puesto + '. No necesitas reenviarlo.');
}

function updateLearningPath(val) {
  const out = document.getElementById('ai-path-output');
  const map = {
    figma: 'Ruta activa: Prototipado en Figma (4h) + Pruebas de Usabilidad (3h).',
    data: 'Ruta activa: Excel Avanzado (5h) + Fundamentos de SQL (6h).',
    dev: 'Ruta activa: HTML5 Semántico (3h) + CSS Responsivo y Accesibilidad (5h).'
  };
  out.textContent = map[val];
  notify('Ruta de aprendizaje actualizada según tu preferencia.');
}

function updateWeight(spanId, value) {
  document.getElementById(spanId).textContent = value + '%';
}

function mapearHabilidades() {
  const input = document.getElementById('skills-input').value.trim();
  if (!input) {
    notify('Escribe tu experiencia actual para analizar sectores.');
    return;
  }
  notify('IA analizó tus habilidades. Revisa y edita las etiquetas antes de buscar.');
}

let largeText = false;
function toggleFontSize() {
  largeText = !largeText;
  document.documentElement.style.setProperty('--font-scale', largeText ? '1.18' : '1');
  notify(largeText ? 'Tamaño de texto ampliado.' : 'Tamaño de texto estándar.');
}

function toggleContrast() {
  document.body.classList.toggle('high-contrast');
  notify('Modo de contraste actualizado.');
}

function notify(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.style.display = 'block';
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.style.display = 'none';
  }, 3500);
}