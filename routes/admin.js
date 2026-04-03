const express = require('express')
const router  = express.Router()
const { reportsByAge, reportsByCSP, reportsByRegion, reportsByCountry, premiumDashboard } = require('../controller/admin')
const { protect }      = require('../middleware/auth')
const { adminProtect } = require('../middleware/admin')

router.get('/reports/age',     protect, adminProtect, reportsByAge)
router.get('/reports/csp',     protect, adminProtect, reportsByCSP)
router.get('/reports/region',  protect, adminProtect, reportsByRegion)
router.get('/reports/country', protect, adminProtect, reportsByCountry)
router.get('/premium',         protect, adminProtect, premiumDashboard)

module.exports = router