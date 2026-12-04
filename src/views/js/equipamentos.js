import { apiFetch, exigirLogin, configurarLogout, mostrarFeedback } from './services/api.js';
exigirLogin(); configurarLogout();
const form = document.getElementById('equipment-form'), feedback = document.getElementById('feedback');
const select = document.getElementById('cliente_id'), tbody = document.getElementById('equipment-list');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function carregar() {
  const [clientes, equipamentos] = await Promise.all([apiFetch('/clientes'), apiFetch('/equipamentos')]);
  select.innerHTML = '<option value="">Selecione</option>' + clientes.map(c => `<option value="${c.id}">${esc(c.nome)}</option>`).join('');
  tbody.innerHTML = equipamentos.map(e => `<tr><td>${esc(e.modelo)}</td><td>${esc(e.cliente_nome)}</td><td>${esc(e.numero_serie)}</td><td><button class="btn danger" data-delete="${e.id}">Excluir</button></td></tr>`).join('') || '<tr><td colspan="4">Nenhum equipamento cadastrado.</td></tr>';
}
form.addEventListener('submit', async e => {
  e.preventDefault();
  try {
    await apiFetch('/equipamentos', { method: 'POST', body: JSON.stringify({
      cliente_id: Number(select.value), modelo: document.getElementById('modelo').value.trim(),
      numero_serie: document.getElementById('numero_serie').value.trim(),
      descricao: document.getElementById('descricao').value.trim()
    }) });
    form.reset(); mostrarFeedback(feedback, 'Equipamento cadastrado com sucesso.', true); await carregar();
  } catch (e) { mostrarFeedback(feedback, e.message); }
});
tbody.addEventListener('click', async e => {
  const id = e.target.dataset.delete;
  if (!id || !confirm('Deseja excluir este equipamento?')) return;
  try { await apiFetch(`/equipamentos/${id}`, { method: 'DELETE' }); await carregar(); }
  catch (e) { mostrarFeedback(feedback, e.message); }
});
carregar().catch(e => mostrarFeedback(feedback, e.message));
