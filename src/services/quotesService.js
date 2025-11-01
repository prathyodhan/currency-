import { db } from "../config/db.js";
import { fetchQuotes } from "../utils/fetchQuotes.js";

export async function getQuotes(region) {
  const quotes = await fetchQuotes(region);

  
  for (const q of quotes) {
    await db.query(
      `INSERT INTO quotes (currency, source, buy_price, sell_price, fetched_at)
       VALUES (?, ?, ?, ?, ?)`,
      [region, q.source, q.buy_price, q.sell_price, q.fetched_at]
    );
  }

  return quotes;
}

export async function getAverage(region) {
  const [rows] = await db.query(
    `SELECT AVG(buy_price) AS avgBuy, AVG(sell_price) AS avgSell
     FROM quotes WHERE currency = ? AND fetched_at > ?`,
    [region, Date.now() - 60 * 1000]
  );

  return {
    average_buy_price: parseFloat(rows[0].avgBuy || 0).toFixed(2),
    average_sell_price: parseFloat(rows[0].avgSell || 0).toFixed(2),
  };
}

export async function getSlippage(region) {
  const avg = await getAverage(region);
  const [rows] = await db.query(
    `SELECT source, buy_price, sell_price FROM quotes WHERE currency = ? ORDER BY fetched_at DESC LIMIT 3`,
    [region]
  );

  return rows.map((r) => ({
    source: r.source,
    buy_price_slippage: ((r.buy_price - avg.average_buy_price) / avg.average_buy_price).toFixed(4),
    sell_price_slippage: ((r.sell_price - avg.average_sell_price) / avg.average_sell_price).toFixed(4),
  }));
}
