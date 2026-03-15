const router = require("express").Router();
const Razorpay = require("razorpay");
const Order = require("../models/Order");
const Book = require("../models/Book");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});


// ===============================
// CREATE RAZORPAY ORDER
// ===============================
router.post("/create-order", async (req, res) => {
  try {
    const order = await razorpay.orders.create({
      amount: req.body.amount * 100,
      currency: "INR",
      receipt: "rcpt_" + Date.now(),
    });

    res.json(order);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Razorpay order failed" });
  }
});

// ================= CANCEL ORDER =================
router.put("/cancel/:id", async (req, res) => {
  try {
    await Order.findByIdAndUpdate(
      req.params.id,
      { status: "CANCELLED" }
    );

    res.json({ msg: "Order cancelled" });

  } catch {
    res.status(500).json({ error: "Cancel failed" });
  }
});
// ===============================
// SAVE ORDER + REDUCE STOCK
// ===============================
router.post("/save", async (req, res) => {
  try {

    const { userId, name, address, items } = req.body;

    if (!userId)
      return res.status(400).json({ error: "UserId missing" });

    // ⭐ CHECK NAME & ADDRESS
    if (!name || !address)
      return res.status(400).json({ error: "Name & Address required" });

    const newOrder = new Order({
      ...req.body,
      name,
      address
    });

    await newOrder.save();

    // ⭐ Reduce stock
    for (let item of items) {
      await Book.findByIdAndUpdate(
        item.bookId,
        { $inc: { stock: -item.qty } }
      );
    }

    res.json({ message: "Order saved successfully" });

  } catch (err) {
    console.log("SAVE ERROR:", err);
    res.status(500).json({ error: "Order save failed" });
  }
});


// ===============================
// GET HISTORY (USER WISE)
// ===============================
router.get("/", async (req, res) => {
  try {

    const userId = req.query.userId;

    if (!userId)
      return res.status(400).json({ error: "UserId required" });

    const orders = await Order
      .find({ userId })
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (err) {
    res.status(500).json({ error: "Fetch failed" });
  }
});

module.exports = router;