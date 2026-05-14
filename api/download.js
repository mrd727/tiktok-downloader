// api/download.js
const axios = require('axios');

module.exports = async (req, res) => {
  const { url } = req.query;
  if (!url) {
    return res.status(400).json({ error: 'Missing URL parameter' });
  }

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

    res.json({
      title: data.data.title || '',
      hdplay: data.data.hdplay || '',
      play: data.data.play || '',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};