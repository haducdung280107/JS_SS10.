const players = [
{ name: "Messi", years: 18, salary: 100 },
{ name: "Ronaldo", years: 20, salary: 95 }, 
{ name: "Neymar", years: 12, salary: 90 }, 
{ name: "Mbappe", years: 7, salary: 85 }, 
{ name: "Haaland", years: 5, salary: 80 }, 
{ name: "Modric", years: 22, salary: 70 }, 
{ name: "Benzema", years: 19, salary: 75 },
];
const analyzeSalary = (minYears, teamPlayers)=>{
    const lastYear = teamPlayers.filter(player=>player.years>=minYears);
    const salaryPlayer = lastYear.reduce((sum,player)=>sum+player.salary,0);
    let highestPaid = null;
    let lowestPaid = null;
  if (lastYear.length > 0) {
    highestPaid = lastYear.reduce((max, player) => 
    (player.salary > max.salary ? player : max), lastYear[0]);
    lowestPaid = lastYear.reduce((min, player) => 
    (player.salary < min.salary ? player : min), lastYear[0]);
  }
    return {salaryPlayer:salaryPlayer,
            highestPaid:highestPaid,
            lowestPaid:lowestPaid,
    };
};
console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));
