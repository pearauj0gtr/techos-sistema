import { apiFetch, exigirLogin, configurarLogout, mostrarFeedback } from './services/api.js';
exigirLogin(); configurarLogout();
const feedback = document.getElementById('feedback');
const usuario = JSON.parse(localStorage.getItem('techos_usuario') || '{}');
document.getElementById('welcome-title').textContent = `Olá, ${usuario.nome || 'usuário'}`;
function statusBadge(status) {
  const labels = { ABERTA: 'Aberta', EM_ANDAMENTO: 'Em andamento', CONCLUIDA: 'Concluída', CANCELADA: 'Cancelada' };
  return `<span class="badge badge-${status.toLowerCase()}">${labels[status] || status}</span>`;
}
try {
  const ordens = await apiFetch('/os');
  document.getElementById('total-os').textContent = ordens.length;
  document.getElementById('open-os').textContent = ordens.filter(o => o.status === 'ABERTA').length;
  document.getElementById('progress-os').textContent = ordens.filter(o => o.status === 'EM_ANDAMENTO').length;
  document.getElementById('done-os').textContent = ordens.filter(o => o.status === 'CONCLUIDA').length;
  const tbody = document.getElementById('recent-orders');
  tbody.innerHTML = ordens.slice(0, 6).map(o => `<tr><td>#${o.id}</td><td>${escapeHtml(o.cliente_nome)}</td><td>${escapeHtml(o.equipamento_modelo)}</td><td>${statusBadge(o.status)}</td></tr>`).join('') || '<tr><td colspan="4">Nenhuma OS cadastrada.</td></tr>';
} catch (e) { mostrarFeedback(feedback, e.message); }
function escapeHtml(v='') { return String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
