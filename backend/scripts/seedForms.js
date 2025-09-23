require('dotenv').config();

(async () => {
  try {
	// 3) Enable sharing
	if (!form.isPublic || !form.shareId) {
	  form.isPublic = true;
	  form.shareId = Form.newShareId();
	  await form.save();
	  console.log('[seedForms] shareId:', form.shareId);
	}

	// 4) Optional: generate some mock responses (keep it light)
	const existing = await Response.countDocuments({ formId: form._id });
	const target = 50; // bump to 1000 later when benchmarking analytics
	if (existing < target) {
	  const docs = [];
	  for (let i = existing; i < target; i++) {
		docs.push({
		  formId: form._id,
		  answers: [
			{ key: 'q1', value: `User ${i}` },
			{ key: 'q2', value: 1 + Math.floor(Math.random() * 5) },
			{ key: 'q3', value: Math.random() > 0.7 ? 'Great session!' : '' },
		  ],
		  meta: { ua: 'seed-script', ip: '127.0.0.1' },
		  createdAt: new Date(Date.now() - Math.random() * 7 * 86400000), // spread across last week
		});
	  }
	  await Response.insertMany(docs);
	  console.log(`[seedForms] inserted ${docs.length} responses`);
	}

	await mongoose.connection.close();
	console.log('[seedForms] done');
  } catch (e) {
	console.error('[seedForms] error', e);
	process.exit(1);
  }
})();