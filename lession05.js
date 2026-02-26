const teamHistory = [
  {
    name: "Messi",
    position: "Forward",
    nationality: "Argentina",
    seasons: {
      "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 3 },
      "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 2 },
      "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 },
    },
  },
  {
    name: "Ronaldo",
    position: "Forward",
    nationality: "Portugal",
    seasons: {
      "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
      "2023-2024": { matches: 35, goals: 30, assists: 10, yellowCards: 4 },
      "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 },
    },
  },
];
const generatePlayerSeasonReport = (playerName, teamHistory) => {
  const player = teamHistory.find((p) => p.name === playerName);
  if (!player) {
    return `Không tìm thấy cầu thủ ${playerName}`;
  }
  const seasonKeys = Object.keys(player.seasons);
  const seasonValues = Object.values(player.seasons);
  const totalMatches = seasonValues.reduce((sum, s) => sum + s.matches, 0);
  const totalGoals = seasonValues.reduce((sum, s) => sum + s.goals, 0);
  const totalAssists = seasonValues.reduce((sum, s) => sum + s.assists, 0);
  const totalYellowCards = seasonValues.reduce((sum, s) => sum + s.yellowCards, 0);
  let bestSeasonKey = seasonKeys[0];
  let bestSeasonData = seasonValues[0];
  seasonKeys.forEach((key) => {
    const current = player.seasons[key];
    const best = player.seasons[bestSeasonKey];
    if (current.goals > best.goals || (current.goals === best.goals && current.assists > best.assists)) {
      bestSeasonKey = key;
      bestSeasonData = current;
    }
  });
  const report = {
    name: player.name,
    position: player.position,
    nationality: player.nationality,
    careerStats: {
      totalMatches,
      totalGoals,
      totalAssists,
      totalYellowCards,
      averageGoalsPerMatch: parseFloat((totalGoals / totalMatches).toFixed(2)),
      averageAssistsPerMatch: parseFloat((totalAssists / totalMatches).toFixed(2)),
      bestSeason: {
        season: bestSeasonKey,
        goals: bestSeasonData.goals,
        assists: bestSeasonData.assists,
      },
    },
  };

  return report;
};
console.log(generatePlayerSeasonReport("Messi", teamHistory));