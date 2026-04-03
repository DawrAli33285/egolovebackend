
const Subscription = require('../models/subscription')

const stripeWebhook = async (req, res) => {
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
    try {
        const sig = req.headers['stripe-signature']

        let event

        try {
            event = stripe.webhooks.constructEvent(
                req.body,
                sig,
                process.env.STRIPE_WEBHOOK_SECRET
            )
        } catch (err) {
            return res.status(400).json({ message: `Webhook error: ${err.message}` })
        }

        if (event.type === 'customer.subscription.deleted') {
            const stripeSubscription = event.data.object

            await Subscription.findOneAndUpdate(
                { stripe_Subscription_Id: stripeSubscription.id },
                { status: 'unactive' },
                { new: true }
            )
        }

        res.status(200).json({ received: true })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

module.exports = { stripeWebhook }