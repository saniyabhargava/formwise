// Basic auth flows with gentle validation. I’ll be swapping to Zod/Joi later if needed.
const User = require('../models/User');
const { sign } = require('../utils/jwt');

// Helper to structure the safe user payload (never send password)
function publicUser(u) {
  return { id: u._id, name: u.name, email: u.email, role: u.role };
}

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'name, email, password required' });

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'email already registered' });

  const user = await User.create({ name, email, password });
  const token = sign({ sub: user._id, role: user.role });
  res.status(201).json({ user: publicUser(user), token });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'email, password required' });

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'invalid credentials' });

  const ok = await user.comparePassword(password);
  if (!ok) return res.status(401).json({ message: 'invalid credentials' });

  const token = sign({ sub: user._id, role: user.role });
  res.json({ user: publicUser(user), token });
};