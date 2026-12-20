// Vercel safety adapter: no checkout is enabled until the actual backend is ported and tested.
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }
  return res.status(200).json({
    open: false,
    mode: 'preparation',
    checkoutEnabled: false,
    availableSkus: [],
    cgvUrl: null,
    retrait: 'Sur rendez-vous, après confirmation',
    livraison: false,
    message: 'Catalogue consultable. Les paiements en ligne ne sont pas encore ouverts. Contactez labrech44@iaoupasia.com pour connaître les disponibilités.'
  });
}
