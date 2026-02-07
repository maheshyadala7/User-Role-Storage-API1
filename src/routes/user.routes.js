const express = require('express');
const router = express.Router();
const {
    createUser,
    getUsers,
    getUsersByRole
} = require('../controllers/user.controller');

router.post('/', createUser);
router.get('/', getUsers);
router.get('/role/:role', getUsersByRole);

module.exports = router;
