import { apiFetch, exigirLogin, configurarLogout, mostrarFeedback } from './services/api.js';
exigirLogin(); configurarLogout();
const form = document.getElementById('client-form'), feedback = document.getElementById('feedback');
const tbody = document.getElementById('clients-list');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const telefone = document.getElementById('telefone');
telefone.addEventListener('input', () => {
  let v = telefone.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 10) v = v.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
  else if (v.length > 6) v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
  else if (v.length > 2) v = v.replace(/^(\d{2})(\d*)/, '($1) $2');
  telefone.value = v;
});
async function carregar() {
  const lista = await apiFetch('/clientes');
  tbody.innerHTML = lista.map(c => `<tr><td>${esc(c.nome)}</td><td>${esc(c.telefone)}</td><td>${esc(c.documento)}</td><td><button class="btn danger" data-delete="${c.id}">Excluir</button></td></tr>`).join('') || '<tr><td colspan="4">Nenhum cliente cadastrado.</td></tr>';
}
form.addEventListener('submit', async e => {
  e.preventDefault();
  try {
    await apiFetch('/clientes', { method: 'POST', body: JSON.stringify({
      nome: document.getElementById('nome').value.trim(),
      telefone: telefone.value,
      documento: document.getElementById('documento').value.trim(),
      email: document.getElementById('email').value.trim()
    }) });
    form.reset(); mostrarFeedback(feedback, 'Cliente cadastrado com sucesso.', true); await carregar();
  } catch (e) { mostrarFeedback(feedback, e.message); }
});
tbody.addEventListener('click', async e => {
  const id = e.target.dataset.delete;
  if (!id || !confirm('Deseja realmente excluir este cliente?')) return;
  try { await apiFetch(`/clientes/${id}`, { method: 'DELETE' }); await carregar(); }
  catch (e) { mostrarFeedback(feedback, e.message); }
});
carregar().catch(e => mostrarFeedback(feedback, e.message));
