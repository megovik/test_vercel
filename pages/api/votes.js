import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  const yes = (await kv.get('votes:yes')) || 0;
  const no = (await kv.get('votes:no')) || 0;
  res.status(200).json({ yes: Number(yes), no: Number(no) });
}
