require('dotenv').config();
const mongoose = require('mongoose');

const MONGO = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/rfid-attendance';

(async () => {
  try {
    console.log('Connecting to MongoDB...', MONGO);
    const conn = await mongoose.connect(MONGO);
    const db = mongoose.connection.db;
    const col = db.collection('users');

    console.log('Current indexes:');
    const idxs = await col.indexes();
    console.log(idxs);

    const nullCount = await col.countDocuments({ studentId: null });
    console.log('Documents with studentId:null ->', nullCount);

    if (nullCount > 0) {
      console.log('Unsetting studentId field on documents where it is null...');
      const r = await col.updateMany({ studentId: null }, { $unset: { studentId: '' } });
      console.log('Updated documents:', r.modifiedCount || r.result?.nModified || r.modifiedCount);
    } else {
      console.log('No documents with studentId:null found.');
    }

    // check for existing index on studentId
    const currentIndexes = await col.indexes();
    const existing = currentIndexes.find(i => i.key && i.key.studentId === 1);
    if (existing) {
      console.log('Found existing studentId index:', existing.name);
      if (existing.unique && existing.sparse) {
        console.log('Index is already unique+sparse — nothing to do.');
      } else {
        console.log('Dropping existing index:', existing.name);
        await col.dropIndex(existing.name);
        console.log('Dropped. Creating unique + sparse index now.');
        await col.createIndex({ studentId: 1 }, { unique: true, sparse: true });
        console.log('Created unique+sparse index on studentId.');
      }
    } else {
      console.log('No studentId index found. Creating unique+sparse index now.');
      await col.createIndex({ studentId: 1 }, { unique: true, sparse: true });
      console.log('Created unique+sparse index on studentId.');
    }

    console.log('Final indexes:');
    console.log(await col.indexes());

    await mongoose.disconnect();
    console.log('Done. Disconnected.');
    process.exit(0);
  } catch (err) {
    console.error('Error during fix:', err);
    try { await mongoose.disconnect(); } catch(e){}
    process.exit(2);
  }
})();
