const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Candidate = require('./models/Candidate');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  'mongodb+srv://singh112002muskan:muskan11@cluster0.ltxq9be.mongodb.net/?appName=Cluster0'
)
.then(() => {
  console.log('MongoDB Connected');
})
.catch(err => {
  console.log(err);
});

app.get('/candidates', async (req, res) => {

  const candidates = await Candidate.find();

  res.json(candidates);

});

app.post('/candidates', async (req, res) => {

  try {

    const existingCandidate =
      await Candidate.findOne({
        email: req.body.email
      });

    if (existingCandidate) {

      return res.status(400).json({
        message: 'Email already exists'
      });

    }

    const candidate =
      new Candidate(req.body);

    await candidate.save();

    res.json(candidate);

  }
  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

app.delete('/candidates/:id', async (req, res) => {

  await Candidate.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: 'Candidate deleted'
  });

});

app.listen(3000, () => {
  console.log('Server running');
});