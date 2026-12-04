export function notFound(req, res) {
  res.status(404).json({ message: 'Recurso não encontrado.' });
}

export function errorHandler(err, req, res, next) {
  console.error(err);
  const status = Number(err.status) || 500;
  const message = status >= 500
    ? 'Ocorreu um erro interno. Tente novamente mais tarde.'
    : err.message;
  res.status(status).json({ message });
}
