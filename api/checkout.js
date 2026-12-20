// Never create a live Stripe session without the fully tested commerce backend.
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }
  return res.status(503).json({
    ok: false,
    error: 'Les paiements en ligne ne sont pas encore ouverts. Aucune commande ni aucun débit n\'a été effectué. Contactez labrech44@iaoupasia.com.'
  });
}
