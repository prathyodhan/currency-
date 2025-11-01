import express from "express";
import {
  getQuotesHandler,
  getAverageHandler,
  getSlippageHandler,
} from "../controllers/quotesController.js";

const router = express.Router();


router.get("/quotes", getQuotesHandler);
router.get("/average", getAverageHandler);
router.get("/slippage", getSlippageHandler);


router.post("/currency/convert", (req, res) => {
  const { from, to, amount } = req.body;

  
  if (!from || !to || !amount) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const rate = 83.25;
  const converted = amount * rate;

  res.json({
    from,
    to,
    amount,
    rate,
    converted,
  });
});

export default router;
