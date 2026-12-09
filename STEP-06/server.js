import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
const app = express();
app.use(cors()); app.use(express.json());
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);
app.get('/health', (req, res) => res.json({ ok: true, step: 'STEP-06' }));
app.get('/api/accounts', async (req, res) => {
  const { data, error } = await supabase.from('accounts').select('*');
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log('STEP-06 Backend running on ' + PORT));
