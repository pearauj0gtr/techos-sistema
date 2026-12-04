import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import authRoutes from './routes/authRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import equipamentoRoutes from './routes/equipamentoRoutes.js';
import osRoutes from './routes/osRoutes.js';
import { autenticar } from './middlewares/auth.js';
import { errorHandler, notFound } from './middlewares/errorHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || true }));
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'views')));

app.get('/api/health', (req, res) => res.json({ status: 'ok', sistema: 'TechOS' }));
app.use('/api', authRoutes);
app.use('/api/clientes', autenticar, clienteRoutes);
app.use('/api/equipamentos', autenticar, equipamentoRoutes);
app.use('/api/os', autenticar, osRoutes);

const openapi = YAML.load(path.join(__dirname, '../docs/openapi.yaml'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi));

app.use(notFound);
app.use(errorHandler);
export default app;
