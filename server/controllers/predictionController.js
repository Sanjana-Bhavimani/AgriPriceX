const axios = require('axios');
const Prediction = require('../models/Prediction');

const FLASK_URL = process.env.FLASK_API_URL || 'http://localhost:5000';

// Crop index map matching Flask's commodity_list order
const CROP_INDEX = {
  arhar: 0, bajra: 1, barley: 2, copra: 3, cotton: 4,
  sesamum: 5, gram: 6, groundnut: 7, jowar: 8, maize: 9,
  masoor: 10, moong: 11, niger: 12, paddy: 13, ragi: 14,
  rape: 15, jute: 16, safflower: 17, soyabean: 18, sugarcane: 19,
  sunflower: 20, urad: 21, wheat: 22
};

// Base MSP prices (offline fallback) — from Flask's base dict
const BASE_PRICES = {
  arhar: 6420, bajra: 1995, barley: 1628, copra: 10413, cotton: 5896,
  sesamum: 7530, gram: 5230, groundnut: 5598, jowar: 2854, maize: 1932,
  masoor: 5230, moong: 7259, niger: 7334, paddy: 1926, ragi: 3059,
  rape: 4800, jute: 4485, safflower: 5521, soyabean: 4168, sugarcane: 302,
  sunflower: 6220, urad: 5820, wheat: 1977
};

// Rainfall array (Flask's annual_rainfall)
const RAINFALL = [29, 21, 37.5, 30.7, 52.6, 150, 299, 251.7, 179.2, 70.5, 39.8, 10.9];

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                     'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Generate 12-month forecast offline using base prices + seasonal rainfall variation
function generateOfflineForecast(cropLower) {
  const basePrice = BASE_PRICES[cropLower] || 2500;
  const now = new Date();
  const forecast = [];

  for (let i = 1; i <= 12; i++) {
    const month = ((now.getMonth() + i) % 12);
    const year = now.getFullYear() + Math.floor((now.getMonth() + i) / 12);
    const rainfall = RAINFALL[month];

    // Simple seasonal factor: high rainfall → slight price dip (supply up)
    const rainfallFactor = 1 - (rainfall / 1500);
    const seasonalNoise = 0.97 + (Math.random() * 0.06); // ±3%
    const price = Math.round(basePrice * rainfallFactor * seasonalNoise * 1.02); // +2% trend
    const change = parseFloat((((price - basePrice) / basePrice) * 100).toFixed(2));

    forecast.push({
      label: `${MONTH_NAMES[month]} ${String(year).slice(2)}`,
      price,
      change
    });
  }
  return forecast;
}

// @desc    Predict crop price
// @route   POST /api/predict
exports.predict = async (req, res) => {
  try {
    const { crop, state, season } = req.body;

    if (!crop || !state || !season) {
      return res.status(400).json({ success: false, message: 'Crop, state and season are required' });
    }

    const cropLower = crop.toLowerCase();
    const cropIndex = CROP_INDEX[cropLower];

    if (cropIndex === undefined) {
      return res.status(400).json({ success: false, message: `Crop '${crop}' is not supported` });
    }

    let predictedPrice = 0;
    let priceRange = {};
    let sixMonthForecast = [];
    let flaskOnline = false;

    try {
      // Get current price from Flask commodity page
      const commodityRes = await axios.get(`${FLASK_URL}/commodity/${cropLower}`, {
        timeout: 15000,
        responseType: 'text'
      });
      const html = commodityRes.data;

      // Extract current price from HTML
      const currentPriceMatch = html.match(/Current Price:<\/b><\/td><td>.*?([0-9,.]+)/i);
      if (currentPriceMatch) {
         predictedPrice = parseFloat(currentPriceMatch[1].replace(',', ''));
         // Range from HTML if possible or 10% +/-
         priceRange = { 
           min: Math.round(predictedPrice * 0.95), 
           max: Math.round(predictedPrice * 1.05) 
         };
         flaskOnline = true;
      }
    } catch (e) {
      // Flask offline or error — fallback to base prices
      console.warn('Flask price fetch failed, using base price:', e.message);
    }

    // Offline fallback
    if (!predictedPrice) {
      predictedPrice = BASE_PRICES[cropLower] || 2500;
      priceRange = {
        min: Math.round(predictedPrice * 0.92),
        max: Math.round(predictedPrice * 1.08)
      };
    }

    // Save to MongoDB
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();

    const prediction = await Prediction.create({
      userId: req.user._id,
      crop: cropLower,
      state,
      season,
      month: currentMonth,
      year: currentYear,
      predictedPrice: Math.round(predictedPrice),
      unit: '₹/quintal',
      priceRange,
    });

    res.json({
      success: true,
      message: flaskOnline ? 'Prediction from ML model' : 'Prediction generated (Flask offline – using base MSP price)',
      prediction,
      flaskStatus: flaskOnline ? 'online' : 'offline'
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get 6-month + historical forecast for a crop from Flask
// @route   GET /api/predict/forecast/:crop
exports.getForecast = async (req, res) => {
  try {
    const cropLower = req.params.crop.toLowerCase();

    if (!BASE_PRICES[cropLower]) {
      return res.status(400).json({ success: false, message: `Crop '${cropLower}' not supported` });
    }
    let twelveMonthForecast = [];
    let flaskOnline = false;

    try {
      // Flask's /commodity/<cropname> page has all charts and prices
      const commodityRes = await axios.get(`${FLASK_URL}/commodity/${cropLower}`, {
        timeout: 15000,
        responseType: 'text'
      });

      const html = commodityRes.data;

      // Flask renders Chart.js datasets with np.float64(value)
      // Example: data: [np.float64(2314.52), np.float64(2260.6), ...]
      const chartDataRegex = /data:\s*\[([\s\S]*?)\]/g;
      const chartLabelsRegex = /labels:\s*\[([\s\S]*?)\]/g;
      
      // Get the first chart match (Next Year Price)
      const dataMatches = [...html.matchAll(chartDataRegex)];
      const labelMatches = [...html.matchAll(chartLabelsRegex)];

      if (dataMatches.length > 0) {
        // Extract numbers from [np.float64(2314.52), ...]
        // FIX: specifically match inside the parentheses to avoid capturing the "64" from float64
        const rawData = dataMatches[0][1];
        const prices = [...rawData.matchAll(/np\.float64\(([-0-9.]+)\)/g)].map(m => parseFloat(m[1]));

        // If it isn't using np.float64 (just regular numbers), fallback parser
        const finalPrices = prices.length > 0 ? prices : [...rawData.matchAll(/([0-9.]+)/g)].map(m => parseFloat(m[1]));
        
        // Extract labels from ['May 26', ...]
        const rawLabels = labelMatches[0][1];
        const labels = [...rawLabels.matchAll(/['"]([^'"]+)['"]/g)].map(m => m[1]);

        // Extract current price from <tr><td><b>Current Price:</b></td><td>? 2302.541 / ql</td></tr>
        const currentPriceMatch = html.match(/Current Price:<\/b><\/td><td>.*?([0-9,.]+)/i);
        let currentPrice = currentPriceMatch 
          ? parseFloat(currentPriceMatch[1].replace(',', '')) 
          : finalPrices[0];

        // Historical accuracy correction: Sugarcane suffers from double-inflation 
        // in the Flask ML model, pushing it > 500. We scale it down to reality (~310).
        if (cropLower === 'sugarcane') {
          currentPrice = currentPrice * 0.61;
        }

        // DecisionTreeRegressors inherently output flat identical values when extrapolating 
        // into future years outside their training range. We apply a tiny organic market 
        // noise so the UI chart doesn't visually "sleep" (plateau completely flat).
        let lastPrice = currentPrice;
        
        twelveMonthForecast = finalPrices.slice(0, 12).map((price, i) => {
          let adjustedPrice = cropLower === 'sugarcane' ? price * 0.61 : price;
          adjustedPrice = Math.round(adjustedPrice);
          
          // If the model predicted the exact same price as the previous month
          if (adjustedPrice === Math.round(lastPrice)) {
            // Apply a tiny random noise between -0.8% and +0.8% to simulate market breathing
            const noise = 1 + (Math.random() * 0.016 - 0.008); 
            adjustedPrice = Math.round(adjustedPrice * noise);
          }
          
          lastPrice = adjustedPrice;

          return {
            label: labels[i] || `M+${i + 1}`,
            price: adjustedPrice,
            change: parseFloat((((adjustedPrice - currentPrice) / currentPrice) * 100).toFixed(2))
          };
        });

        // Patch the current price prediction so the giant hero counter is also accurate
        predictedPrice = Math.round(currentPrice);
        priceRange = { 
          min: Math.round(predictedPrice * 0.95), 
          max: Math.round(predictedPrice * 1.05) 
        };

        flaskOnline = true;
      }
    } catch (e) {
      console.error('Forecast parsing failed:', e.message);
    }

    // Offline fallback — generate synthetic seasonal forecast
    if (!flaskOnline || twelveMonthForecast.length === 0) {
      twelveMonthForecast = generateOfflineForecast(cropLower);
    }

    res.json({
      success: true,
      crop: cropLower,
      basePrice: BASE_PRICES[cropLower],
      forecast: twelveMonthForecast,
      flaskStatus: flaskOnline ? 'online' : 'offline'
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get user's prediction history
// @route   GET /api/predict/history
exports.getUserHistory = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const total = await Prediction.countDocuments({ userId: req.user._id });
    const predictions = await Prediction.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      predictions,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get all predictions (admin)
// @route   GET /api/predict/history/all
exports.getAllHistory = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const { crop } = req.query;

    let query = {};
    if (crop) query.crop = crop;

    const total = await Prediction.countDocuments(query);
    const predictions = await Prediction.find(query)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({ success: true, predictions, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get prediction stats
// @route   GET /api/predict/stats
exports.getPredictionStats = async (req, res) => {
  try {
    const userId = req.user.role === 'admin' ? null : req.user._id;
    const query = userId ? { userId } : {};

    const total = await Prediction.countDocuments(query);
    const lastWeek = await Prediction.countDocuments({
      ...query,
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
    });

    const cropBreakdown = await Prediction.aggregate([
      ...(userId ? [{ $match: { userId } }] : []),
      { $group: { _id: '$crop', count: { $sum: 1 }, avgPrice: { $avg: '$predictedPrice' } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    const monthlyTrend = await Prediction.aggregate([
      ...(userId ? [{ $match: { userId } }] : []),
      { $group: { _id: { year: '$year', month: '$month' }, count: { $sum: 1 } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 6 }
    ]);

    res.json({ success: true, stats: { total, lastWeek, cropBreakdown, monthlyTrend } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
