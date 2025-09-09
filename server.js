const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();
app.use(express.json());
app.use(cors());

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);
const dbName = 'language';
const collectionName = 'logins'; // corrected name

// Connect to MongoDB once
let collection;
client.connect()
  .then(() => {
    const db = client.db(dbName);
    collection = db.collection(collectionName);
    console.log('Connected to MongoDB');
  })
  .catch(err => console.error(err));

// Signup endpoint
app.post('/signup', async (req, res) => {
  try {
    const data = req.body;
    await collection.insertOne(data);
    res.status(200).json({ message: 'Signup successful' });
  } catch (err) {
    res.status(500).json({ message: 'Error saving data', error: err });
  }
});

// Login endpoint
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await collection.findOne({ email, password });
    if (user) {
      res.status(200).json({ message: 'Login successful' });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (err) {
    res.status(500).json({ message: 'Error logging in', error: err });
  }
});

app.listen(5000, () => console.log('Server running at http://localhost:5000'));
