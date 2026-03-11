const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');

async function testApi() {
  const form = new FormData();
  form.append('email', 'test@example.com');
  form.append('file', fs.createReadStream('../sales_q1_2026.csv'));

  try {
    const response = await axios.post('http://localhost:3000/api/analyze', form, {
      headers: {
        ...form.getHeaders(),
        'x-api-key': 'your_secret_api_key_here'
      }
    });
    console.log('Success:', response.data);
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
}

testApi();
