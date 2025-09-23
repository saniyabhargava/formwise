const mongoose = require('mongoose');
const Form = require('../models/Form'); // adjust the relative path if different

module.exports = async function requireFormOwner(req, res, next) {
  try {
    // accept both :id and :formId so routes can be consistent either way
    const formId = req.params.id || req.params.formId;

    if (!formId || !mongoose.isValidObjectId(formId)) {
      return res.status(400).json({ message: 'invalid form id' });
    }

    const form = await Form.findOne({ _id: formId, owner: req.user._id });
    if (!form) return res.status(404).json({ message: 'form not found' });

    req.form = form;
    next();
  } catch (err) {
    next(err);
  }
};
