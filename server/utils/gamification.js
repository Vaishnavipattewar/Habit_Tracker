export const calculateLevel = (totalPoints) => {
  return Math.floor(totalPoints / 100) + 1;
};

export const updateBadges = (user, habits) => {
  const badges = new Set(user.badges || []);

  const maxStreak = habits.reduce((max, h) => Math.max(max, h.longestStreak || 0), 0);

  if (maxStreak >= 7) badges.add('7-day Streak');
  if (maxStreak >= 30) badges.add('30-day Streak');
  if (maxStreak >= 100) badges.add('100-day Streak');

  if (user.totalPoints >= 500) badges.add('500 Points Club');
  if (user.totalPoints >= 1000) badges.add('1000 Points Club');

  user.badges = Array.from(badges);
  return user;
};
