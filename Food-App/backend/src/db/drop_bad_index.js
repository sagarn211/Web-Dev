// require('dotenv').config({ path: './src/.env' });
// const mongoose = require('mongoose');

// async function dropBadIndex(){
//     try{
//         await mongoose.connect(process.env.MONGODB_URI);
//         const db = mongoose.connection.db;
//         const collection = db.collection('users');

//         const indexes = await collection.indexes();
//         const badIndex = indexes.find(idx => idx.name === 'emmail_1');
//         if(badIndex){
//             console.log('Found bad index `emmail_1`, dropping...');
//             await collection.dropIndex('emmail_1');
//             console.log('Dropped index `emmail_1`.');
//         } else {
//             console.log('No `emmail_1` index found.');
//         }
//     }catch(err){
//         console.error('Error dropping index:', err);
//         process.exitCode = 1;
//     }finally{
//         await mongoose.disconnect();
//     }
// }

// dropBadIndex();
