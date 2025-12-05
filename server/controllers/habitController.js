import Habit from '../models/Habit.js';
import User from '../models/User.js';
import { calculateLevel, updateBadges } from '../utils/gamification.js';

/* ------------------------ DATE HELPERS (FIXED) ------------------------ */

const toUTCDateStart = (d) => {
  const date = new Date(d);
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
};

const isSameDay = (d1, d2) => {
  const a = toUTCDateStart(d1);
  const b = toUTCDateStart(d2);
  return a.getTime() === b.getTime();
};

const isYesterday = (d1, d2) => {
  const a = toUTCDateStart(d1).getTime();
  const b = toUTCDateStart(d2).getTime();
  const oneDay = 24 * 60 * 60 * 1000;
  return a - b === oneDay;
};

/* ------------------------ CONTROLLERS ------------------------ */

export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(habits);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createHabit = async (req, res) => {
  try {
    const { name, description, frequency, pointsPerCompletion } = req.body;

    const habit = await Habit.create({
      user: req.user._id,
      name,
      description,
      frequency,
      pointsPerCompletion: pointsPerCompletion || 10,
    });

    res.status(201).json(habit);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateHabit = async (req, res) => {
  try {
    const habit = await Habit.findOne({ _id: req.params.id, user: req.user._id });
    if (!habit) return res.status(404).json({ message: 'Habit not found' });

    const { name, description, frequency, pointsPerCompletion } = req.body;

    habit.name = name ?? habit.name;
    habit.description = description ?? habit.description;
    habit.frequency = frequency ?? habit.frequency;
    habit.pointsPerCompletion = pointsPerCompletion ?? habit.pointsPerCompletion;

    const updated = await habit.save();
    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!habit) return res.status(404).json({ message: 'Habit not found' });

    res.json({ message: 'Habit deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const completeHabit = async (req, res) => {
  try {
    const habit = await Habit.findOne({ _id: req.params.id, user: req.user._id });
    if (!habit) return res.status(404).json({ message: 'Habit not found' });

    const now = new Date();
    const last = habit.lastCompletedAt ? new Date(habit.lastCompletedAt) : null;

    // Already completed today?
    if (last && isSameDay(now, last)) {
      return res.status(400).json({ message: 'Habit already completed today' });
    }

    // Check if yesterday
    if (last && isYesterday(now, last)) {
      habit.currentStreak += 1;
    } else {
      habit.currentStreak = 1;
    }

    // Update longest streak
    if (habit.currentStreak > habit.longestStreak) {
      habit.longestStreak = habit.currentStreak;
    }

    // Update habit completion info
    habit.lastCompletedAt = now;
    habit.totalPoints += habit.pointsPerCompletion;
    habit.history.push({
      date: now,
      pointsEarned: habit.pointsPerCompletion
    });

    await habit.save();

    // Update user gamification
    const user = await User.findById(req.user._id);
    user.totalPoints += habit.pointsPerCompletion;
    user.level = calculateLevel(user.totalPoints);

    const userHabits = await Habit.find({ user: req.user._id });
    updateBadges(user, userHabits);

    await user.save();

    res.json({ habit, user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
