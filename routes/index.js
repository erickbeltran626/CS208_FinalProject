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
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = 10;

    req.db.query('SELECT COUNT(*) AS total FROM comments;', (err, results) => {
        if (err) {
            return res.render('comments', {
                title: 'Comments | Downtown Donuts',
                comments: [],
                error: 'Unable to load comments. Please try again later.'
            });
        }

        const totalPages = Math.max(1, Math.ceil(results[0].total / limit));
        const currentPage = Math.min(page, totalPages);
        const offset = (currentPage - 1) * limit;

        req.db.query(
            'SELECT * FROM comments ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?;',
            [limit, offset],
            (err, results) => {
                if (err) {
                    return res.render('comments', {
                        title: 'Comments | Downtown Donuts',
                        comments: [],
                        error: 'Unable to load comments. Please try again later.'
                    });
                }

                res.render('comments', {
                    title: 'Comments | Downtown Donuts',
                    comments: results,
                    currentPage: currentPage,
                    totalPages: totalPages
                });
            }
        );
    });
});

/* Submit a customer comment */
router.post('/comments/create', function(req, res) {
    const { name, comment } = req.body;

    // Validate input
    if (typeof name !== 'string' || typeof comment !== 'string') {
        return res.status(400).json({
            message: 'Please enter a name and comment.'
        });
    }

    const cleanName = name.trim();
    const cleanComment = comment.trim();

    if (!cleanName || !cleanComment) {
        return res.status(400).json({
            message: 'Name and comment cannot be empty.'
        });
    }

    if (cleanName.length > 50 || cleanComment.length > 500) {
        return res.status(400).json({
            message: 'Name or comment exceeds the character limit.'
        });
    }

    // Store the comment
    req.db.query(
        'INSERT INTO comments (name, comment) VALUES (?, ?);',
        [cleanName, cleanComment],
        (err, results) => {
            if (err) {
                console.error('Error adding comment:', err);
                return res.status(500).json({
                    message: 'Unable to submit comment. Please try again later.'
                });
            }

            res.status(201).json({
                message: 'Comment submitted successfully!'
            });
        }
    );
});

module.exports = router;