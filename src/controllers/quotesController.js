import { getQuotes, getAverage, getSlippage } from "../services/quotesService.js";

export const getQuotesHandler = async (req, res) => {
  try {
    const region = process.env.REGION;
    const data = await getQuotes(region);
    res.json(data);
  } catch (err) {
    console.error("Error in /quotes:", err);
    res.status(500).json({ error: "Failed to fetch quotes" });
  }
};

export const getAverageHandler = async (req, res) => {
  try {
    const region = process.env.REGION;
    const data = await getAverage(region);
    res.json(data);
  } catch (err) {
    console.error("Error in /average:", err);
    res.status(500).json({ error: "Failed to fetch average" });
  }
};

export const getSlippageHandler = async (req, res) => {
  try {
    const region = process.env.REGION;
    const data = await getSlippage(region);
    res.json(data);
  } catch (err) {
    console.error("Error in /slippage:", err);
    res.status(500).json({ error: "Failed to fetch slippage" });
  }
};
