import { mostrarFeedback } from './services/api.js';

const form = document.getElementById('login-form');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const botao = form.querySelector('button');
  botao.disabled = true;
  botao.textContent = 'Entrando...';
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: document.getElementById('email').value.trim(),
        senha: document.getElementById('senha').value
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || (response.status === 500
      ? 'Erro interno. Tente novamente.'
      : 'Não foi possível entrar. Confira seus dados.'));
    localStorage.setItem('techos_token', data.token);
    localStorage.setItem('techos_usuario', JSON.stringify(data.usuario));
    window.location.href = '/dashboard.html';
  } catch (error) {
    mostrarFeedback(feedback, error.message || 'Falha de conexão. Tente novamente.');
  } finally {
    botao.disabled = false;
    botao.textContent = 'Entrar no sistema';
  }
});
