/**
 * Vérifie qu'un utilisateur est connecté avant d'autoriser
 * l'accès à une route protégée.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.session - Session active de l'utilisateur.
 * @param {Object} res - Réponse Express.
 * @param {Function} next - Fonction permettant de passer au middleware suivant.
 * @returns {void}
 */
function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.status(401).send("Accès refusé. Veuillez vous connecter.");
  }

  next();
}

module.exports = { requireAuth };