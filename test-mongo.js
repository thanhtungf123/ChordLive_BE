const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://thanhtungphankt_db_user:admin123@chordlive.mijh35a.mongodb.net/chordlive?appName=ChordLive";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("Connected successfully to server");
  } catch (err) {
    console.error("Connection failed:", err.message);
  } finally {
    await client.close();
  }
}

run();
