const express = require('express');
const router = express.Router();
const hc = require('../controllers/habitController');

router.get('/', hc.getAllHabits);
router.post('/', hc.createHabit);
router.delete('/:id', hc.removeHabit);
router.post('/:id/day', hc.updateHabitDay);

module.exports = router;