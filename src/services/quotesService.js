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
     FROM quotes WHERE currency = ?`,
    [region]
  );

 
  return {
    average_buy_price: rows[0].avgBuy ? parseFloat(rows[0].avgBuy).toFixed(2) : "0.00",
    average_sell_price: rows[0].avgSell ? parseFloat(rows[0].avgSell).toFixed(2) : "0.00",
  };
}


export async function getSlippage(region) {
  const avg = await getAverage(region);

  const avgBuy = parseFloat(avg.average_buy_price);
  const avgSell = parseFloat(avg.average_sell_price);

  const [rows] = await db.query(
    `SELECT source, buy_price, sell_price 
     FROM quotes 
     WHERE currency = ? 
     ORDER BY fetched_at DESC 
     LIMIT 3`,
    [region]
  );

  
  return rows.map((r) => ({
    source: r.source,
    buy_price_slippage:
      avgBuy && avgBuy !== 0
        ? ((r.buy_price - avgBuy) / avgBuy).toFixed(4)
        : "0.0000",
    sell_price_slippage:
      avgSell && avgSell !== 0
        ? ((r.sell_price - avgSell) / avgSell).toFixed(4)
        : "0.0000",
  }));
}
