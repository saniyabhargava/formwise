const mongoose = require('mongoose');
const crypto = require('crypto');


// I’m keeping field definitions simple for MVP; we can extend types/validations later.
const fieldSchema = new mongoose.Schema(
{
key: { type: String, required: true }, // stable id for answers, like "q1"
label: { type: String, required: true },
type: {
type: String,
enum: ['text', 'textarea', 'number', 'select', 'checkbox', 'radio', 'date', 'email'],
required: true,
},
required: { type: Boolean, default: false },
options: [{ label: String, value: String }], // used by select/radio/checkbox
validations: {
min: Number,
max: Number,
pattern: String, // simple regex string if needed later
},
},
{ _id: false }
);


const formSchema = new mongoose.Schema(
{
title: { type: String, required: true, trim: true },
description: { type: String, default: '' },
fields: { type: [fieldSchema], default: [] },
createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },


// public sharing
isPublic: { type: Boolean, default: false },
shareId: { type: String, unique: true, sparse: true, index: true },
},
{ timestamps: true }
);


// Generate a short, URL-safe share id. (I’m using Node’s crypto; no extra deps.)
formSchema.statics.newShareId = function () {
return crypto.randomBytes(8).toString('base64url');
};


module.exports = mongoose.model('Form', formSchema);