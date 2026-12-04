var express = require('express');
var router = express.Router();

/* Home page */
router.get('/', function(req, res) {
    res.render('index', { title: 'Downtown Donuts' });
});

/* Menu page */
router.get('/menu', function(req, res) {
    res.render('menu', { title: 'Menu | Downtown Donuts' });
});

/* About Us page */
router.get('/about', function(req, res) {
    res.render('about', { title: 'About Us | Downtown Donuts' });
});

/* Comments page */
router.get('/comments', function(req, res) {
    res.render('comments', { title: 'Comments | Downtown Donuts' });
});

module.exports = router;