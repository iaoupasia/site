// Fail closed: the Cloudflare D1/Resend withdrawal service has not been ported to Vercel.
const contact = 'labrech44@iaoupasia.com';
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, available: false, contact });
  }
  if (req.method === 'POST') {
    return res.status(503).json({
      ok: false,
      error: 'Formulaire en ligne indisponible : envoyez votre déclaration par e-mail à ' + contact + '. Aucune déclaration n\'a été enregistrée par ce formulaire.',
      contact
    });
  }
  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Méthode non autorisée.' });
}
