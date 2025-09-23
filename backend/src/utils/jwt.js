const jwt = require('jsonwebtoken');

function sign(payload, expiresIn = process.env.JWT_EXPIRES_IN || '1h') {
  // I’m signing only minimal user info to keep token small
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
}

function verify(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

module.exports = { sign, verify };