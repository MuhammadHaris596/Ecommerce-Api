

require('dotenv').config();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const makePayment = async (paymentMethod, amount) => {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount * 100, 
    currency: 'usd',
    payment_method:  paymentMethod,
    confirm: true,
  });

  return paymentIntent; 
};

module.exports = makePayment;
