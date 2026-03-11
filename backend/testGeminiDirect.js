const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testKey() {
  try {
    const genAI = new GoogleGenerativeAI('AIzaSyDQC7TsPXSD6AMM2g6xIO1oRxMCwMjiRIM');
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent('Say hello world');
    const response = await result.response;
    console.log('SUCCESS: ', response.text());
  } catch (error) {
    console.error('ERROR: ', error.message);
  }
}

testKey();
