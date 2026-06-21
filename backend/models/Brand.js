const mongoose = require('mongoose');

const brandSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, unique: true },
  logo: { url: String, publicId: String },
  description: { type: String },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

brandSchema.pre('save', async function(next) {
  if (this.isModified('name') || this.isNew) {
    const slugify = require('slugify');
    let slug = slugify(this.name, { lower: true, strict: true });
    const existing = await mongoose.model('Brand').findOne({ slug, _id: { $ne: this._id } });
    if (existing) slug = `${slug}-${Date.now()}`;
    this.slug = slug;
  }
  next();
});

module.exports = mongoose.model('Brand', brandSchema);
