// Simple Mongo connection wrapper. Keeping it explicit so I remember options.
const mongoose = require('mongoose');

module.exports = async function connectDB(uri) {
  if (!uri) throw new Error('MONGO_URI missing');
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, {
    autoIndex: true, // helpful in dev; for prod we’d manage indexes explicitly
  });
  console.log('[db] connected');
};
