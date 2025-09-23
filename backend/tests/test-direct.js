// tests/test-direct.js
const { MongoClient } = require('mongodb');

// Paste the EXACT connection string from Atlas here, replacing <password>
const MONGODB_URI = 'mongodb+srv://newuser:ihopethisworks123@cluster0.5kjiwtm.mongodb.net/?retryWrites=true&w=majority';
async function testConnection() {
    try {
        console.log('Testing with fresh Atlas connection string...');
        const client = new MongoClient(MONGODB_URI);
        await client.connect();
        console.log('✅ Connected successfully!');
        await client.close();
    } catch (error) {
        console.error('❌ Connection failed:', error.message);
    }
}

testConnection();