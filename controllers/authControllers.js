const bcrypt = require("bcrypt");
const User = require("../models/User");

/**
 * Connecte un utilisateur à partir de son email et de son mot de passe.
 * Si les identifiants sont valides, les informations utiles sont stockées en session.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.body - Corps de la requête.
 * @param {string} req.body.email - Email de l'utilisateur.
 * @param {string} req.body.password - Mot de passe en clair saisi par l'utilisateur.
 * @param {Object} req.session - Session Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send("Email et mot de passe requis");
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user) {
      return res.status(404).send("Utilisateur introuvable");
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).send("Mot de passe incorrect");
    }

    req.session.user = {
      id: user._id,
      username: user.username,
      email: user.email,
    };

    return res.redirect("/dashboard");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la connexion");
  }
}

/**
 * Déconnecte l'utilisateur courant en détruisant sa session.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.session - Session Express.
 * @param {Object} res - Réponse Express.
 * @returns {void}
 */
function logout(req, res) {
  req.session.destroy((error) => {
    if (error) {
      console.error(error);
      return res.status(500).send("Erreur lors de la déconnexion");
    }

    return res.redirect("/");
  });
}

module.exports = {
  login,
  logout,
};