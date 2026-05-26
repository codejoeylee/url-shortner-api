import mongoose from 'mongoose';


//In here we have our mongoose model 
///A Mongoose model is essentially a class that you define with properties (schema) and methods,
// and then you create instances(documents) from that class.
const urlSchema = new mongoose.Schema({
  originalUrl: { type: String, required: true },
  shortCode: { type: String, required: true, unique: true },
  shortUrl : {type : String , required : true },
  clicks: { type: Number, default: 0 },
  clickLog: [{ timestamp: Date, userAgent: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Url', urlSchema);