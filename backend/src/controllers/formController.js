const Form = require('../models/Form');
const Response = require('../models/Response');

function validateFields(fields = []) {
  if (!Array.isArray(fields)) return 'fields must be an array';
  for (const f of fields) {
    if (!f.key || !f.label || !f.type) return 'each field needs key, label, type';
  }
  return null;
}

async function create(req, res) {
  const { title, description = '', fields = [] } = req.body;
  if (!title) return res.status(400).json({ message: 'title required' });
  const err = validateFields(fields);
  if (err) return res.status(400).json({ message: err });
  const form = await Form.create({ title, description, fields, createdBy: req.user.id });
  res.status(201).json({ form });
}

async function getOneOwner(req, res) {
  const form = await Form.findById(req.params.id).lean();
  if (!form) return res.status(404).json({ message: 'form not found' });
  if (form.createdBy.toString() !== req.user.id) return res.status(403).json({ message: 'forbidden: not form owner' });
  res.json({ form });
}

async function share(req, res) {
  const form = await Form.findById(req.params.id);
  if (!form) return res.status(404).json({ message: 'form not found' });
  if (form.createdBy.toString() !== req.user.id) return res.status(403).json({ message: 'forbidden: not form owner' });
  
  const { enable = true } = req.body;
  if (!enable) {
    form.isPublic = false;
    form.shareId = undefined;
  } else {
    form.isPublic = true;
    form.shareId = Form.newShareId();
  }
  await form.save();
  res.json({ isPublic: form.isPublic, shareId: form.shareId });
}

async function getPublic(req, res) {
  const form = await Form.findOne({ shareId: req.params.shareId, isPublic: true })
    .select('title description fields shareId createdAt')
    .lean();
  if (!form) return res.status(404).json({ message: 'form not found or not public' });
  res.json({ form });
}

async function submitPublicResponse(req, res) {
  const { shareId } = req.params;
  const form = await Form.findOne({ shareId, isPublic: true }).select('_id').lean();
  if (!form) return res.status(404).json({ message: 'form not found or not public' });

  const { answers = [] } = req.body;
  const r = await Response.create({
    formId: form._id,
    answers,
    meta: { ua: req.headers['user-agent'], ip: req.ip },
  });
  res.status(201).json({ responseId: r._id });
}

async function analytics(req, res) {
  const { id } = req.params;
  const form = await Form.findById(id).select('createdBy fields').lean();
  if (!form) return res.status(404).json({ message: 'form not found' });
  if (form.createdBy.toString() !== req.user.id) return res.status(403).json({ message: 'forbidden' });

  const now = new Date();
  const from = new Date(now);
  from.setDate(now.getDate() - 6);

  const pipeline = [
    { $match: { formId: form._id } },
    {
      $facet: {
        total: [{ $count: 'n' }],
        last7Days: [
          { $match: { createdAt: { $gte: from } } },
          { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, n: { $count: {} } } },
          { $sort: { _id: 1 } },
        ],
        perField: [
          { $unwind: '$answers' },
          { $match: { 'answers.value': { $ne: null } } },
          { $group: { _id: { key: '$answers.key', value: '$answers.value' }, n: { $count: {} } } },
          { $group: { _id: '$_id.key', values: { $push: { value: '$_id.value', n: '$n' } } } },
          { $project: { _id: 0, key: '$_id', values: 1 } },
        ],
      },
    },
  ];

  const [agg] = await Response.aggregate(pipeline);
  const total = agg.total[0]?.n || 0;
  res.json({ total, last7Days: agg.last7Days, perField: agg.perField });
}

module.exports = {
  create,
  getOneOwner,
  share,
  getPublic,
  submitPublicResponse,
  analytics,
};


