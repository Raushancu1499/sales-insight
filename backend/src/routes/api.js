const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const requireApiKey = require('../middleware/auth');
const { generateSummary } = require('../services/llmService');
const { sendSummaryEmail } = require('../services/emailService');

/**
 * @swagger
 * /api/analyze:
 *   post:
 *     summary: Uploads sales data, generates an AI summary, and emails it.
 *     tags: [Sales Analysis]
 *     security:
 *       - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *               - email
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: The CSV or Excel file containing sales data.
 *               email:
 *                 type: string
 *                 format: email
 *                 description: The recipient email address for the summary.
 *     responses:
 *       200:
 *         description: Summary generated and email sent successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 summary:
 *                   type: string
 *       400:
 *         description: Bad request (missing file or email, invalid format).
 *       401:
 *         description: Unauthorized (missing or invalid API key).
 *       500:
 *         description: Internal server error.
 */
router.post('/analyze', requireApiKey, upload.single('file'), async (req, res, next) => {
  try {
    const { email } = req.body;
    const file = req.file;

    // Validation
    if (!file) {
      return res.status(400).json({ error: 'Sales data file is required.' });
    }
    if (!email) {
      return res.status(400).json({ error: 'Recipient email address is required.' });
    }

    // Convert file buffer to string preview (Taking first 5000 characters to prevent overloading LLM)
    // For a real production app dealing with Excel, we would use a library like 'xlsx' to parse it properly.
    // For CSV, raw text is fine for Gemini if it's not too huge.
    let dataString = file.buffer.toString('utf-8');
    const MAX_CHARS = 10000;
    if (dataString.length > MAX_CHARS) {
      dataString = dataString.substring(0, MAX_CHARS) + '\n... [Data Truncated]';
    }

    // Step 1: Generate AI Summary
    const summary = await generateSummary(dataString);

    // Step 2: Send Email
    await sendSummaryEmail(email, summary);

    return res.status(200).json({
      message: 'Summary successfully generated and emailed.',
      summary: summary
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
