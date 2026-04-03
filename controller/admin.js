const User = require('../models/user')
const BarometerResult = require('../models/quiz')



const reportsByAge = async (req, res) => {
    try {
        const data = await User.aggregate([
            {
                $lookup: {
                    from:         'barometerresults',
                    localField:   '_id',
                    foreignField: 'user',
                    as:           'reports'
                }
            },
            { $unwind: '$reports' },
            {
                $group: {
                    _id:   '$age',
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ])

        res.status(200).json({ message: 'Reports by age', data })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

const reportsByCSP = async (req, res) => {
    try {
        const data = await User.aggregate([
            {
                $lookup: {
                    from:         'barometerresults',
                    localField:   '_id',
                    foreignField: 'user',
                    as:           'reports'
                }
            },
            { $unwind: '$reports' },
            {
                $group: {
                    _id:   '$csp',
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ])

        res.status(200).json({ message: 'Reports by CSP', data })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

const reportsByRegion = async (req, res) => {
    try {
        const data = await User.aggregate([
            {
                $lookup: {
                    from:         'barometerresults',
                    localField:   '_id',
                    foreignField: 'user',
                    as:           'reports'
                }
            },
            { $unwind: '$reports' },
            {
                $group: {
                    _id:   '$region',
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ])

        res.status(200).json({ message: 'Reports by region', data })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

const reportsByCountry = async (req, res) => {
    try {
        const data = await User.aggregate([
            {
                $lookup: {
                    from:         'barometerresults',
                    localField:   '_id',
                    foreignField: 'user',
                    as:           'reports'
                }
            },
            { $unwind: '$reports' },
            {
                $group: {
                    _id:   '$country',
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ])

        res.status(200).json({ message: 'Reports by country', data })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}



const premiumDashboard = async (req, res) => {
    try {
        const [byAge, byCSP, byRegion, byCountry, registrationStats, loginStats] = await Promise.all([

          
            User.aggregate([
                { $lookup: { from: 'barometerresults', localField: '_id', foreignField: 'user', as: 'reports' } },
                { $unwind: '$reports' },
                { $group: { _id: '$age', count: { $sum: 1 } } },
                { $sort: { _id: 1 } }
            ]),

          
            User.aggregate([
                { $lookup: { from: 'barometerresults', localField: '_id', foreignField: 'user', as: 'reports' } },
                { $unwind: '$reports' },
                { $group: { _id: '$csp', count: { $sum: 1 } } },
                { $sort: { count: -1 } }
            ]),

        
            User.aggregate([
                { $lookup: { from: 'barometerresults', localField: '_id', foreignField: 'user', as: 'reports' } },
                { $unwind: '$reports' },
                { $group: { _id: '$region', count: { $sum: 1 } } },
                { $sort: { count: -1 } }
            ]),

          
            User.aggregate([
                { $lookup: { from: 'barometerresults', localField: '_id', foreignField: 'user', as: 'reports' } },
                { $unwind: '$reports' },
                { $group: { _id: '$country', count: { $sum: 1 } } },
                { $sort: { count: -1 } }
            ]),

            
            User.aggregate([
                {
                    $group: {
                        _id:   { $dateToString: { format: '%Y-%m-%d', date: '$registrationDate' } },
                        count: { $sum: 1 }
                    }
                },
                { $sort: { _id: 1 } }
            ]),

            User.aggregate([
                { $match: { lastLogin: { $exists: true } } },
                {
                    $group: {
                        _id:   { $dateToString: { format: '%Y-%m-%d', date: '$lastLogin' } },
                        count: { $sum: 1 }
                    }
                },
                { $sort: { _id: 1 } }
            ])
        ])

        res.status(200).json({
            message: 'Premium dashboard',
            data: {
                byAge,
                byCSP,
                byRegion,
                byCountry,
                registrationStats,
                loginStats
            }
        })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

module.exports = { reportsByAge, reportsByCSP, reportsByRegion, reportsByCountry, premiumDashboard }