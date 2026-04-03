const express = require('express');
const router = express.Router();
const { registerUser, loginUser, updateUser,getUser} = require('../controller/user');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload'); 
router.post('/register', registerUser);

router.post('/login',    loginUser);
router.put('/update',    protect, upload.single('avatar'),updateUser); 
router.get('/getUser',protect,getUser)

module.exports = router;