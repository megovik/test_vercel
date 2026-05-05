import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { choice } = req.body;

  if (choice !== 'yes' && choice !== 'no') {
    return res.status(400).json({ error: 'Invalid choice' });
  }

  await kv.incr(`votes:${choice}`);

  const yes = (await kv.get('votes:yes')) || 0;
  const no = (await kv.get('votes:no')) || 0;

  res.status(200).json({ yes: Number(yes), no: Number(no) });
}
