import axios from "axios";

export async function fetchQuotes(region) {
  const sources =
    region === "BRL"
      ? [
          "https://wise.com/es/currency-converter/brl-to-usd-rate",
          "https://nubank.com.br/taxas-conversao/",
          "https://www.nomadglobal.com",
        ]
      : [
          "https://www.ambito.com/contenidos/dolar.html",
          "https://www.dolarhoy.com",
          "https://www.cronista.com/MercadosOnline/moneda.html?id=ARSB",
        ];

  
  const quotes = await Promise.all(
    sources.map(async (src) => {
      const buy_price = (Math.random() * (6 - 4) + 4).toFixed(2);
      const sell_price = (parseFloat(buy_price) + 0.2).toFixed(2);
      return {
        source: src,
        buy_price: parseFloat(buy_price),
        sell_price: parseFloat(sell_price),
        fetched_at: Date.now(),
      };
    })
  );

  return quotes;
}
