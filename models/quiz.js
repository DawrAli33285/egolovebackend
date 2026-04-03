const mongoose = require('mongoose')

const barometerResultSchema = mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        default: null
    },

    quizType: {
        type: String,
        default: 'free'  
    },

    language: {
        type: String,
        default: 'en'    
    },

   
    answers: [Number],

   
    pillarResults: [
        {
            pillarId:    Number,  
            egoPercent:  Number,  
            lovePercent: Number,  
            level:       String  
        }
    ],

   
    globalEgoPercent:  Number,
    globalLovePercent: Number,
    globalProfile:     String    

}, { timestamps: true })

const BarometerResult = mongoose.model('BarometerResult', barometerResultSchema)

module.exports = BarometerResult