const Razorpay = require("razorpay");
const crypto = require("crypto");
require("dotenv").config();

const createdOrder = async (req, res) => {
    try {
        const instance = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
        });

        const options = {
            amount: 10000, // ₹100 in paise
            currency: "INR",
            receipt: crypto.randomBytes(10).toString("hex")
        };

        const order = await instance.orders.create(options);

        res.status(200).json({
            success: true,
            order
        });

    } catch (error) {
        console.log("Create Order Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        if (expectedSignature === razorpay_signature) {
            return res.status(200).json({
                success: true,
                message: "Payment verified successfully"
            });
        }

        return res.status(400).json({
            success: false,
            message: "Invalid payment signature"
        });

    } catch (error) {
        console.log("Verify Payment Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createdOrder,
    verifyPayment
};