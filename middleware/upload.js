const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, '/tmp/public/files/images');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const fileFilter = (req, file, cb) => {
    const allowedExtensions = /jpeg|jpg|png|webp|jfif/;      
    const allowedMimeTypes = /image\/(jpeg|png|webp|jpg)/;    
  
    const extValid  = allowedExtensions.test(path.extname(file.originalname).toLowerCase());
    const mimeValid = allowedMimeTypes.test(file.mimetype);
  
    if (extValid && mimeValid) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed (jpg, jpeg, jfif, png, webp)'));
    }
  };


const upload = multer({ storage, fileFilter });

module.exports = upload;