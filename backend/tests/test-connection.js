// tests/test-connection.js
const fs = require('fs');
const path = require('path');

// Clear any existing environment variables
delete process.env.MONGODB_URI;

const envPath = path.join(__dirname, '..', '.env');
console.log('Loading .env from:', envPath);

// Force reload dotenv
delete require.cache[require.resolve('dotenv')];
require('dotenv').config({ path: envPath });

console.log('Raw .env content:');
console.log(fs.readFileSync(envPath, 'utf8'));
console.log('---');

console.log('MONGODB_URI after loading:', process.env.MONGODB_URI);
console.log('All MONGO* vars:', Object.keys(process.env).filter(k => k.includes('MONGO')));

const { MongoClient } = require('mongodb');

async function testConnection() {
    if (!process.env.MONGODB_URI) {
        console.error('❌ MONGODB_URI not found');
        return;
    }
    
    try {
        console.log('Attempting connection...');
        const client = new MongoClient(process.env.MONGODB_URI);
        await client.connect();
        console.log('✅ Connected successfully');
        await client.close();
    } catch (error) {
        console.error('❌ Connection failed:', error.message);
    }
}

testConnection();