const API_BASE = '/api';

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem('techos_token');
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  } catch {
    throw new ApiError(0, 'Não foi possível conectar ao servidor. Verifique sua internet e tente novamente.');
  }

  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const messages = {
      400: data.message || 'Confira os dados informados e tente novamente.',
      401: data.message || 'Sua sessão terminou. Faça login novamente.',
      404: data.message || 'Não encontramos o registro solicitado.',
      500: data.message || 'O servidor encontrou um problema. Tente novamente mais tarde.'
    };
    const message = messages[response.status] || data.message || 'Não foi possível concluir a operação.';
    if (response.status === 401) {
      localStorage.removeItem('techos_token');
      localStorage.removeItem('techos_usuario');
      window.location.href = '/login.html';
    }
    throw new ApiError(response.status, message);
  }
  return data;
}

export function mostrarFeedback(elemento, mensagem, sucesso = false) {
  if (!elemento) return;
  elemento.textContent = mensagem;
  elemento.classList.toggle('success', sucesso);
}

export function exigirLogin() {
  if (!localStorage.getItem('techos_token')) window.location.replace('/login.html');
}

export function configurarLogout() {
  document.getElementById('logout')?.addEventListener('click', () => {
    localStorage.removeItem('techos_token');
    localStorage.removeItem('techos_usuario');
    window.location.replace('/login.html');
  });
}
