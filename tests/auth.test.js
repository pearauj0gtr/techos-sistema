import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { autenticar } from '../src/middlewares/auth.js';

process.env.JWT_SECRET = 'chave-de-teste-para-o-techos';

function criarApp() {
  const app = express();
  app.get('/privado', autenticar, (req, res) => res.json({ usuario: req.usuario.id }));
  return app;
}

test('rota protegida retorna HTTP 401 sem token', async () => {
  const response = await request(criarApp()).get('/privado');
  assert.equal(response.status, 401);
  assert.match(response.body.message, /login/i);
});

test('rota protegida aceita token JWT válido', async () => {
  const token = jwt.sign({ id: 7 }, process.env.JWT_SECRET, { expiresIn: '1h' });
  const response = await request(criarApp()).get('/privado').set('Authorization', `Bearer ${token}`);
  assert.equal(response.status, 200);
  assert.equal(response.body.usuario, 7);
});

test('rota protegida rejeita token inválido', async () => {
  const response = await request(criarApp()).get('/privado').set('Authorization', 'Bearer token-invalido');
  assert.equal(response.status, 401);
});
