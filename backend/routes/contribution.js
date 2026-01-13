const express = require('express');
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');
const {
  uploadProject,
  getMyContributions,
  deleteContribution
} = require('../controllers/contribution');
const { User } = require('../models');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Contributions
 *   description: User contribution APIs
 */

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

// Multer config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../../uploads'));
  },
  filename: async function (req, file, cb) {
    try {
      const user = await User.findByPk(req.userId);
      const userName = user ? user.name.replace(/\s+/g, '_') : 'unknown_user';
      const originalNameWithoutExt = path.parse(file.originalname).name.replace(/\s+/g, '_');
      const timestamp = Date.now();
      const extension = path.extname(file.originalname);
      const newFilename = `${userName}_${originalNameWithoutExt}_${timestamp}${extension}`;
      cb(null, newFilename);
    } catch (error) {
      cb(error);
    }
  }
});

const upload = multer({ storage });

/**
 * @swagger
 * /api/contributions/upload:
 *   post:
 *     summary: Upload a project
 *     tags: [Contributions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               projectFile:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Project uploaded successfully
 *       401:
 *         description: Unauthorized
 */
router.post('/upload', auth, upload.single('projectFile'), uploadProject);

/**
 * @swagger
 * /api/contributions/my-contributions:
 *   get:
 *     summary: Get logged-in user's contributions
 *     tags: [Contributions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of contributions
 *       401:
 *         description: Unauthorized
 */
router.get('/my-contributions', auth, getMyContributions);

/**
 * @swagger
 * /api/contributions/{id}:
 *   delete:
 *     summary: Delete a contribution by ID
 *     tags: [Contributions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Contribution ID
 *     responses:
 *       200:
 *         description: Contribution deleted
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Contribution not found
 */
router.delete('/:id', auth, deleteContribution);

module.exports = router;
