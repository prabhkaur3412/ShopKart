require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

function readJson(res) {
  return res.json().catch(() => ({}));
}

function countryFlag(code) {
  return String(code).toUpperCase().replace(/[A-Z]/g, letter =>
    String.fromCodePoint(127397 + letter.charCodeAt(0))
  );
}

app.get('/api/assistant/status', (_req, res) => {
  res.json({ configured: Boolean(process.env.AI_API_KEY && process.env.AI_API_URL) });
});

app.post('/api/assistant', async (req, res) => {
  const key = process.env.AI_API_KEY;
  const url = process.env.AI_API_URL;
  const message = String(req.body?.message || '').trim().slice(0, 2000);
  if (!message) return res.status(400).json({ error: 'Enter a question.' });
  if (!key || !url) return res.json({ mode: 'demo', configured: false });
  const products = Array.isArray(req.body?.products) ? req.body.products.slice(0, 80).map(product => ({
    id: String(product.id || '').slice(0, 80),
    name: String(product.name || '').slice(0, 160),
    brand: String(product.brand || '').slice(0, 100),
    price: Number.isFinite(Number(product.price)) ? Number(product.price) : null,
    old: Number.isFinite(Number(product.old)) ? Number(product.old) : null,
    rating: Number.isFinite(Number(product.rating)) ? Number(product.rating) : null,
    category: String(product.category || '').slice(0, 80),
    description: String(product.description || '').slice(0, 400),
    specifications: product.specifications && typeof product.specifications === 'object' ? product.specifications : {}
  })) : [];
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.AI_MODEL || 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are ShopKart AI, a shopping assistant. Use only the catalogue context supplied by the shopper interface for product facts. Do not invent products, live prices, stock, discounts, price history, compatibility, order tracking, delivery timelines, return/refund terms, or payment policies. If a fact is not in the supplied context, clearly say it is unavailable in this ShopKart demo. The site has no confirmed delivery, returns, refunds, or payment-policy information.' },
          { role: 'user', content: JSON.stringify({ question: message, catalogue: products }) }
        ]
      })
    });
    const data = await readJson(response);
    if (!response.ok) return res.status(502).json({ error: 'The AI service could not answer right now.' });
    const text = data.choices?.[0]?.message?.content || data.output_text || '';
    if (!text) return res.status(502).json({ error: 'The AI service returned an empty answer.' });
    return res.json({ mode: 'live', configured: true, text });
  } catch (error) {
    return res.status(502).json({ error: 'The AI service could not be reached.' });
  }
});

app.post('/api/weather', async (req, res) => {
  try {
    let lat = req.body?.lat;
    let lon = req.body?.lon;
    let city = String(req.body?.city || '').trim();
    let state = String(req.body?.state || '').trim();
    let country = String(req.body?.country || '').trim();
    let countryCode = String(req.body?.countryCode || '').trim().toUpperCase();
    let address = '';
    if (city && (lat == null || lon == null)) {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
      const geo = await readJson(geoRes);
      if (!geoRes.ok) {
        console.error(`Open-Meteo weather geocoding failed (HTTP ${geoRes.status}).`);
        return res.status(502).json({ error: 'City lookup is temporarily unavailable.' });
      }
      const hit = geo.results && geo.results[0];
      if (!hit) return res.status(404).json({ error: 'City not found. Try another name.' });
      lat = hit.latitude;
      lon = hit.longitude;
      city = hit.name || city;
      state = hit.admin1 || state;
      country = hit.country || country;
      countryCode = hit.country_code || countryCode;
    }
    if (lat == null || lon == null || !Number.isFinite(Number(lat)) || !Number.isFinite(Number(lon)) ||
        Number(lat) < -90 || Number(lat) > 90 || Number(lon) < -180 || Number(lon) > 180) {
      return res.status(400).json({ error: 'Share a location or enter a city.' });
    }
    if (!city || !state) {
      try {
        const rev = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`, {
          headers: { 'User-Agent': 'ShopKartDemo/1.0 (local shopping demo)' }
        });
        const place = await readJson(rev);
        const a = place.address || {};
        city = city || a.city || a.town || a.village || a.county || 'Your location';
        state = a.state || state;
        address = String(place.display_name || '');
        country = a.country || country;
        countryCode = a.country_code || countryCode;
      } catch (error) {
        console.warn('Reverse geocoding failed for the weather location.', error);
        if (!city) city = 'Your location';
      }
    }
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto`);
    const weather = await readJson(weatherRes);
    if (!weatherRes.ok || !weather.current) {
      console.error(`Open-Meteo forecast failed (HTTP ${weatherRes.status}).`);
      return res.status(502).json({ error: 'Live weather is unavailable right now.' });
    }
    return res.json({
      source: 'Open-Meteo',
      city,
      state,
      country,
      countryCode,
      address,
      temperature: weather.current.temperature_2m,
      feelsLike: weather.current.apparent_temperature,
      humidity: weather.current.relative_humidity_2m,
      windSpeed: weather.current.wind_speed_10m,
      latitude: Number(lat),
      longitude: Number(lon),
      code: weather.current.weather_code,
      high: weather.daily?.temperature_2m_max?.[0],
      low: weather.daily?.temperature_2m_min?.[0],
      dailyCode: weather.daily?.weather_code?.[0]
    });
  } catch (error) {
    console.error('Weather endpoint request failed.', error);
    return res.status(502).json({ error: 'Live weather is unavailable right now.' });
  }
});

let weatherCountriesCache = { expiresAt: 0, countries: null };
app.get('/api/weather/countries', async (_req, res) => {
  if (weatherCountriesCache.countries && weatherCountriesCache.expiresAt > Date.now()) {
    return res.json(weatherCountriesCache.countries);
  }
  try {
    const response = await fetch('https://countriesnow.space/api/v0.1/countries/codes');
    const data = await readJson(response);
    if (!response.ok || data.error || !Array.isArray(data.data)) return res.status(502).json({ error: 'Country list is unavailable right now.' });
    const countries = data.data.map(item => {
      const code = String(item.code || '').toUpperCase();
      return {
        code,
        name: String(item.name || ''),
        flag: countryFlag(code),
        callingCode: String(item.dial_code || '')
      };
    }).filter(item => /^[A-Z]{2}$/.test(item.code) && item.name)
      .sort((a, b) => a.name.localeCompare(b.name));
    weatherCountriesCache = { countries, expiresAt: Date.now() + 24 * 60 * 60 * 1000 };
    return res.json(countries);
  } catch (error) {
    return res.status(502).json({ error: 'Country list is unavailable right now.' });
  }
});

app.get('/api/weather/cities', async (req, res) => {
  const countryCode = String(req.query.country || '').trim().toUpperCase();
  const name = String(req.query.name || '').trim().slice(0, 80);
  if ((countryCode && !/^[A-Z]{2}$/.test(countryCode)) || name.length < 2) {
    return res.status(400).json({ error: 'Enter at least two characters to search for a city.' });
  }
  try {
    const params = new URLSearchParams({ name, count: '5', language: 'en', format: 'json' });
    if (countryCode) params.set('countryCode', countryCode);
    const url = `https://geocoding-api.open-meteo.com/v1/search?${params}`;
    const response = await fetch(url);
    const data = await readJson(response);
    if (!response.ok) {
      console.error(`Open-Meteo city search failed (HTTP ${response.status}).`);
      return res.status(502).json({ error: 'City search is unavailable right now.' });
    }
    const results = Array.isArray(data.results) ? data.results : [];
    const cities = results.filter(item => !countryCode || String(item.country_code || '').toUpperCase() === countryCode)
      .map(item => ({
        name: String(item.name || ''),
        admin1: String(item.admin1 || ''),
        country: String(item.country || ''),
        countryCode: String(item.country_code || '').toUpperCase(),
        latitude: item.latitude,
        longitude: item.longitude
      }));
    return res.json(cities);
  } catch (error) {
    console.error('Open-Meteo city geocoding request failed.', error);
    return res.status(502).json({ error: 'City search is unavailable right now.' });
  }
});

app.post('/api/price-alert', (req, res) => {
  const email = String(req.body?.email || '').trim();
  const productId = String(req.body?.productId || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !productId) {
    return res.status(400).json({ error: 'Enter a valid email address.' });
  }
  return res.json({
    mode: 'demo',
    connected: false,
    message: 'Price alerts are not connected. Nothing was sent. You can keep this request on this device only.'
  });
});

app.post('/api/auth/send-email', async (req, res) => {
  const email = String(req.body.email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return res.status(503).json({ error: 'Email service is not configured. Add SMTP settings to .env.' });
  }
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    });
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: email,
      subject: 'Your ShopKart verification code',
      text: `Your ShopKart verification code is ${otp}.`,
      html: `<p>Your ShopKart verification code is <b>${otp}</b>.</p>`
    });
    return res.json({ success: true });
  } catch (error) {
    return res.status(502).json({ error: 'Unable to send verification email.' });
  }
});

app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'index.html')));

const port = Number(process.env.PORT || 8080);
app.listen(port, () => console.log(`ShopKart running at http://localhost:${port}`));
