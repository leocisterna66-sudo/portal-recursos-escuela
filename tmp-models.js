import dotenv from 'dotenv';

dotenv.config();

const response = await fetch('https://api.groq.com/v1/models', {
  headers: {
    Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
  },
});

const data = await response.text();
console.log(data);
