const mongoose=require('mongoose')

const subscriptionSchema=mongoose.Schema({
    user:{
        type:mongoose.Schema.ObjectId,
        ref:'user'
    },
    price:{
        type:Number
    },
    status:{
        type:String,
        enum:['active','unactive']
    },
    stripe_Subscription_Id:{
        type:String
    }
})


const subscriptionModel=mongoose.model('subscription',subscriptionSchema)
module.exports=subscriptionModel