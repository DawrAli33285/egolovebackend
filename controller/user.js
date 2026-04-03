const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs=require('fs')
const path=require('path')
const registerUser = async (req, res) => {
  try {
    const { full_name, email, password, age } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      full_name,
      email,
      password: hashedPassword,
      age,
      role:'user'
    });

    res.status(201).json({ message: 'User registered successfully', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' })
        }

      
        await User.findByIdAndUpdate(user._id, { lastLogin: Date.now() })

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

        res.status(200).json({ message: 'Login successful', token , user })
    } catch (error) {
      console.log(error.message)
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

const updateUser = async (req, res) => {
  try {
    const { full_name, email, password, age } = req.body;
    const userId = req.user.id;

    const updateData = { full_name, email, age };

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    
    const uploadDir = path.join(__dirname, '..', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    if (req.file) {
      updateData.avatar = `${process.env.backendurl}/uploads/${req.file.filename}`;
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { returnDocument: 'after', runValidators: true }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ message: 'User updated successfully', user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getUser=async(req,res)=>{
  try{
let user=await User.findById(req.user.id)
if(!user){
  return res.status(400).json({
    error:"User not found"
  })
}
return res.status(200).json({
  user
})
  }catch(error){
    console.log(error.message)
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}
module.exports = { registerUser, loginUser, updateUser, getUser };