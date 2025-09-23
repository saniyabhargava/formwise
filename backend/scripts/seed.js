// Quick seeding for local testing and benchmarks.
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    // create bench for user if doesnt exist already
    const email = 'bench@formwise.dev';
    const password = 'benchpass123';

    const exists = await User.findOne({ email });
    if (!exists) {
      await User.create({ name: 'Bench User', email, password });
      console.log('[seed] created bench user', email);
    } else {
      console.log('[seed] bench user already exists');
    }
    await mongoose.connection.close();
  } catch (e) {
    console.error('[seed] error', e);
    process.exit(1);
  }
})();
