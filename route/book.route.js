const express = require('express');
const { upload } = require('../middleware/multer.middleware');
const { createItem,getBooks , deleteBook} = require('../controller/book.controller');

const router = express.Router();

// Route to create book
router.post('/Books', upload.single('pdf'), createItem);
router.get('/getbooks',getBooks);
router.delete('/delbook/:id',deleteBook);
module.exports = router;



