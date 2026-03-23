const Habit = require('../models/Habit');
const SECRET_CODE = "230204";

exports.getAllHabits = async (req, res) => {
  const habits = await Habit.find();
  res.json(habits);
};

exports.createHabit = async (req, res) => {
  if (req.body.secret !== SECRET_CODE) return res.status(401).send('Invalid secret');
  const habit = new Habit({
    name: req.body.name,
    description: req.body.description,
    startDate: req.body.startDate,
    days: []
  });
  await habit.save();
  res.json(habit);
};

exports.removeHabit = async (req, res) => {
  if (req.body.secret !== SECRET_CODE) return res.status(401).send('Invalid secret');
  await Habit.findByIdAndDelete(req.params.id);
  res.json({success: true});
};

exports.updateHabitDay = async (req, res) => {
  if (req.body.secret !== SECRET_CODE) return res.status(401).send('Invalid secret');
  const { id } = req.params;
  const { date, status } = req.body;
  const habit = await Habit.findById(id);
  const idx = habit.days.findIndex(d => d.date === date);
  if (idx !== -1) {
    habit.days[idx].status = status;
  } else {
    habit.days.push({ date, status });
  }
  await habit.save();
  res.json(habit);
};