const mongoose = require('mongoose');


const answerSchema = new mongoose.Schema(
{
key: { type: String, required: true }, // matches fields[i].key
value: mongoose.Schema.Types.Mixed, // text/number/array/etc.
},
{ _id: false }
);


const responseSchema = new mongoose.Schema(
{
formId: { type: mongoose.Schema.Types.ObjectId, ref: 'Form', required: true, index: true },
answers: { type: [answerSchema], default: [] },
meta: {
ua: String,
ip: String,
},
},
{ timestamps: true }
);


module.exports = mongoose.model('Response', responseSchema);