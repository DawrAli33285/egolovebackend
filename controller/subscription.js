
const Subscription = require('../models/subscription')
const usermodel = require('../models/user')

const createSubscription = async (req, res) => {
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
    try {
        const { email, amount, currency = 'usd', interval = 'month', paymentMethod } = req.body

        if (!paymentMethod) {
            return res.status(400).json({ message: 'Payment method is required' })
        }

        const existingSubscription = await Subscription.findOne({ user: req.user.id, status: 'active' })
        if (existingSubscription) {
            return res.status(400).json({ message: 'User already has an active subscription' })
        }

        const customer = await stripe.customers.create({ email })

        await stripe.paymentMethods.attach(paymentMethod, { customer: customer.id })

        await stripe.customers.update(customer.id, {
            invoice_settings: { default_payment_method: paymentMethod }
        })

        const price = await stripe.prices.create({
            unit_amount: Math.round(amount * 100),
            currency,
            recurring: { interval },
            product_data: { name: 'Barometre EGO vs LOVE Premium' }
        })

        const stripeSubscription = await stripe.subscriptions.create({
            customer: customer.id,
            items: [{ price: price.id }],
            default_payment_method: paymentMethod,
        })

        const subscription = await Subscription.create({
            user:                   req.user.id,
            price:                  amount,
            status:                 'active',
            stripe_Subscription_Id: stripeSubscription.id
        })

        await usermodel.findByIdAndUpdate(req.user.id,{
            isPremium:true
        })
        res.status(201).json({ message: 'Subscription created successfully', subscription })
    } catch (error) {
        console.log(error.message)
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

const getUserSubscription = async (req, res) => {
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)
    try {
        const subscription = await Subscription.findOne({ user: req.user.id })

        if (!subscription) {
            return res.status(404).json({ message: 'No subscription found for this user' })
        }

        res.status(200).json(subscription)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

module.exports = { createSubscription, getUserSubscription }