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

/* Get customer comments */
router.get('/comments', function(req, res) {
    req.db.query('SELECT * FROM comments ORDER BY created_at DESC, id DESC;', (err, results) => {
        if (err) {
            console.error('Error fetching comments:', err);
            return res.render('comments', {
                title: 'Comments | Downtown Donuts',
                comments: [],
                error: 'Unable to load comments. Please try again later.'
            });
        }

        res.render('comments', {
            title: 'Comments | Downtown Donuts',
            comments: results
        });
    });
});

module.exports = router;