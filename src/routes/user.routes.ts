import { Router } from "express";

const router = Router();

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List of users
 */
router.get("/api/users", (req, res) => {
  res.json([{ id: 1, name: "Arnold" }]);
});

export default router;
