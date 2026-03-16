const bcrypt = require("bcrypt");
const User = require("../models/User");

/**
 * Récupère la liste complète des utilisateurs sans renvoyer leurs mots de passe.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getAllUsers(req, res) {
  try {
    const users = await User.find().select("-password");
    return res.json(users);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la récupération des utilisateurs");
  }
}

/**
 * Récupère un utilisateur à partir de son adresse email.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.params - Paramètres de route.
 * @param {string} req.params.email - Email de l'utilisateur recherché.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getUserByEmail(req, res) {
  try {
    const email = req.params.email.trim().toLowerCase();
    const user = await User.findOne({ email }).select("-password");

    if (!user) {
      return res.status(404).send("Utilisateur introuvable");
    }

    return res.json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la récupération de l'utilisateur");
  }
}

/**
 * Crée un nouvel utilisateur après validation des données
 * et hashage du mot de passe.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.body - Corps de la requête.
 * @param {string} req.body.username - Nom d'utilisateur.
 * @param {string} req.body.email - Email de l'utilisateur.
 * @param {string} req.body.password - Mot de passe en clair à hasher.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function createUser(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).send("Tous les champs sont requis");
    }

    if (password.length < 6) {
      return res
        .status(400)
        .send("Le mot de passe doit contenir au moins 6 caractères");
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).send("Cet email existe déjà");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username: username.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(201).json({
      message: "Utilisateur créé avec succès",
      user: {
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la création de l'utilisateur");
  }
}

/**
 * Met à jour un utilisateur existant à partir de son email.
 * Le mot de passe est rehashé s'il est modifié.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.params - Paramètres de route.
 * @param {string} req.params.email - Email de l'utilisateur à modifier.
 * @param {Object} req.body - Corps de la requête.
 * @param {string} [req.body.username] - Nouveau nom d'utilisateur.
 * @param {string} [req.body.password] - Nouveau mot de passe en clair.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function updateUser(req, res) {
  try {
    const email = req.params.email.trim().toLowerCase();
    const { username, password } = req.body;

    const updateData = {};

    if (username) {
      updateData.username = username.trim();
    }

    if (password) {
      if (password.length < 6) {
        return res
          .status(400)
          .send("Le mot de passe doit contenir au moins 6 caractères");
      }

      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findOneAndUpdate(
      { email },
      updateData,
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).send("Utilisateur introuvable");
    }

    return res.json(updatedUser);
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la mise à jour de l'utilisateur");
  }
}

/**
 * Supprime un utilisateur à partir de son adresse email.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} req.params - Paramètres de route.
 * @param {string} req.params.email - Email de l'utilisateur à supprimer.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function deleteUser(req, res) {
  try {
    const email = req.params.email.trim().toLowerCase();

    const deletedUser = await User.findOneAndDelete({ email });

    if (!deletedUser) {
      return res.status(404).send("Utilisateur introuvable");
    }

    return res.send("Utilisateur supprimé avec succès");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Erreur lors de la suppression de l'utilisateur");
  }
}

module.exports = {
  getAllUsers,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser,
};