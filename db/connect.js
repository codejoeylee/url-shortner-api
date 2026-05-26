import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); // we connect to our db with our db string
    console.log('✓ MongoDB connected'); // Display if our db is connected 
  } catch (err) {
    console.error('DB Error:', err.message); // If there is an error connecting to our db , we log the error as well
    process.exit(1);
  }
};