const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// API proxy to TikWM
app.get('/api/download', async (req, res) => {
  const { url } = req.query;
  if (!url) return res.status(400).json({ error: 'Missing URL parameter' });

  try {
    const response = await axios.get('https://www.tikwm.com/api/', {
      params: { url },
      headers: { 'User-Agent': 'Mozilla/5.0' },
      timeout: 10000,
    });

    const data = response.data;
    if (data.code !== 0 || !data.data) {
      return res.status(400).json({ error: data.msg || 'Failed to fetch video' });
    }

    // Return relevant fields (hdplay = HD no watermark, play = normal no watermark)
    res.json({
      title: data.data.title || '',
      hdplay: data.data.hdplay || '',
      play: data.data.play || '',
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));