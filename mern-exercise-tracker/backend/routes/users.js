const router = require('express').Router();
const { error } = require('firebase-functions/logger');
let User = require('../models/user.model');

router.route('/').get((req, res) => {
    User.find()
    .then(users => res.json(users))
    .catch(err => res.status(400).json('Error: ' + error));
});

router.route('/add').post();