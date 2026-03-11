const requireApiKey = (req, res, next) => {
  const apiKey = req.header('x-api-key');
  const validApiKey = process.env.API_KEY;

  if (!validApiKey) {
    console.warn('API_KEY is not set in environment variables! Allowing request for development.');
    return next(); // If no API key configured, pass through (or you might want to return 500 in prod)
  }

  if (!apiKey || apiKey !== validApiKey) {
    return res.status(401).json({ error: 'Unauthorized: Invalid or missing API key.' });
  }

  next();
};

module.exports = requireApiKey;
