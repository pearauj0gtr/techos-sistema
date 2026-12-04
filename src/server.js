import 'dotenv/config';
import app from './app.js';

if (!process.env.JWT_SECRET) {
  throw new Error('Defina JWT_SECRET no arquivo .env antes de iniciar.');
}
const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`TechOS disponível em http://localhost:${port}`));
