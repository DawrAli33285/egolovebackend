const mongoose=require('mongoose')

const userSchema=mongoose.Schema({
    full_name:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    },
    age:{
        type:Number
    },
    avatar:{
type:String,
default:'https://images.unsplash.com/photo-1535615615570-3b839f4359be?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    isPremium: { type: Boolean, default: false },
    lastLogin:        { type: Date },
    csp:              { type: String },  
    region:           { type: String }, 
    country:          { type: String },  
    role:             { type: String, enum: ['user', 'admin'], default: 'user' },
},{
    timestamps:true
})

const usermodel=mongoose.model('user',userSchema)


module.exports=usermodel