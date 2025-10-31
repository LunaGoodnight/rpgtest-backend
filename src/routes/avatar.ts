import express from 'express';
import User from '../models/User';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Get current user's avatar
router.get('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ avatar: user.avatar });
  } catch (error) {
    console.error('Get avatar error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update avatar
router.put('/', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { skinColor, hairStyle, hairColor, topClothing, bottomClothing, shoes, accessories } = req.body;

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update avatar fields
    if (skinColor !== undefined) user.avatar.skinColor = skinColor;
    if (hairStyle !== undefined) user.avatar.hairStyle = hairStyle;
    if (hairColor !== undefined) user.avatar.hairColor = hairColor;
    if (topClothing !== undefined) user.avatar.topClothing = topClothing;
    if (bottomClothing !== undefined) user.avatar.bottomClothing = bottomClothing;
    if (shoes !== undefined) user.avatar.shoes = shoes;
    if (accessories !== undefined) user.avatar.accessories = accessories;

    await user.save();

    res.json({
      message: 'Avatar updated successfully',
      avatar: user.avatar
    });
  } catch (error) {
    console.error('Update avatar error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
