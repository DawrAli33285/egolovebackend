const express = require('express')
const router  = express.Router()
const { createResult, getResultById, sendReport } = require('../controller/quiz')
const { protect } = require('../middleware/auth')

router.post('/',        createResult)          
router.get('/:id',     protect, getResultById)  
router.post('/send-report',protect, sendReport);
module.exports = router