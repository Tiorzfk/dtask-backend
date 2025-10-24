import mongoose from 'mongoose';

const createIndexes = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const db = mongoose.connection.db;
  const tasks = db.collection('tasks');

  await tasks.createIndex({ userId: 1, createdAt: -1 });
  await tasks.createIndex({ status: 1 });

  console.log('✅ Indexes created');
  await mongoose.disconnect();
};

createIndexes().catch(console.error);
