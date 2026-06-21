const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  code: { type: String, trim: true },
  slug: { type: String, unique: true },
  description: { type: String, trim: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  brand: { type: mongoose.Schema.Types.ObjectId, ref: 'Brand' },
  price: { type: Number },
  sizes: [{ type: String }],
  colors: [{ type: String }],
  images: [{
    url: { type: String, required: true },
    publicId: { type: String }
  }],
  isFeatured: { type: Boolean, default: false },
  isNewArrival: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Auto-generate slug
productSchema.pre('save', async function(next) {
  if (this.isModified('name') || this.isNew) {
    const slugify = require('slugify');
    let slug = slugify(this.name, { lower: true, strict: true });
    const existing = await mongoose.model('Product').findOne({ slug, _id: { $ne: this._id } });
    if (existing) slug = `${slug}-${Date.now()}`;
    this.slug = slug;
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
