import { apiFetch, exigirLogin, configurarLogout, mostrarFeedback } from './services/api.js';
exigirLogin(); configurarLogout();
const form = document.getElementById('os-form'), feedback = document.getElementById('feedback');
const clienteSelect = document.getElementById('cliente_id'), equipamentoSelect = document.getElementById('equipamento_id'), tbody = document.getElementById('orders-list');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const label = s => ({ABERTA:'Aberta',EM_ANDAMENTO:'Em andamento',CONCLUIDA:'Concluída',CANCELADA:'Cancelada'}[s] || s);
async function carregarBase() {
  const [clientes, equipamentos] = await Promise.all([apiFetch('/clientes'), apiFetch('/equipamentos')]);
  clienteSelect.innerHTML = '<option value="">Selecione</option>' + clientes.map(c => `<option value="${c.id}">${esc(c.nome)}</option>`).join('');
  clienteSelect.addEventListener('change', () => {
    equipamentoSelect.innerHTML = '<option value="">Selecione</option>' + equipamentos.filter(e => e.cliente_id == clienteSelect.value).map(e => `<option value="${e.id}">${esc(e.modelo)}</option>`).join('');
  });
}
async function carregarOrdens() {
  const lista = await apiFetch('/os');
  tbody.innerHTML = lista.map(o => `<tr><td>#${o.id}</td><td>${esc(o.cliente_nome)}</td><td>${esc(o.equipamento_modelo)}</td><td>${esc(o.descricao_defeito)}</td><td><span class="badge badge-${o.status.toLowerCase()}">${label(o.status)}</span></td><td>${o.status !== 'CONCLUIDA' && o.status !== 'CANCELADA' ? `<button class="btn primary" data-done="${o.id}">Concluir</button>` : '—'} <button class="btn danger" data-delete="${o.id}">Excluir</button></td></tr>`).join('') || '<tr><td colspan="6">Nenhuma OS cadastrada.</td></tr>';
}
form.addEventListener('submit', async e => {
  e.preventDefault();
  try {
    await apiFetch('/os', { method: 'POST', body: JSON.stringify({
      cliente_id: Number(clienteSelect.value), equipamento_id: Number(equipamentoSelect.value),
      descricao_defeito: document.getElementById('descricao_defeito').value.trim()
    }) });
    form.reset(); equipamentoSelect.innerHTML = '<option value="">Selecione o cliente primeiro</option>';
    mostrarFeedback(feedback, 'Ordem de Serviço aberta com sucesso.', true); await carregarOrdens();
  } catch (e) { mostrarFeedback(feedback, e.message); }
});
tbody.addEventListener('click', async e => {
  const done = e.target.dataset.done, del = e.target.dataset.delete;
  try {
    if (done) {
      const valor = prompt('Informe o valor do serviço (R$):', '150.00');
      if (valor === null) return;
      await apiFetch(`/os/${done}/concluir`, { method: 'PATCH', body: JSON.stringify({ valor_servico: Number(valor.replace(',', '.')) }) });
    } else if (del && confirm('Deseja excluir esta OS?')) {
      await apiFetch(`/os/${del}`, { method: 'DELETE' });
    } else return;
    await carregarOrdens();
  } catch (e) { mostrarFeedback(feedback, e.message); }
});
await carregarBase();
await carregarOrdens();
