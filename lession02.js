const player={
    name:"De Bruyne",
    position:"MidfieIder",
    goals:8,
    assists:25,
    matchesPlayed:35,
};
const addPerformanceScore =(playerObj)=>{
    const performancePerMatch= ( playerObj.goals + playerObj.assists ) / playerObj. matchesPlayed;
    if(performancePerMatch>1){
        playerObj.isKeyPlayer = true;
    } else {
        playerObj.isKeyPlayer = false;
    }
    console.log("name :",playerObj.name);
    console.log("position",playerObj.position);
    console.log("goals",playerObj.goals);
    console.log("matchesPlayed",playerObj.matchesPlayed);
    console.log("performancePerMatch",performancePerMatch);
    console.log("isKeyPlayer",playerObj.isKeyPlayer);
}
addPerformanceScore(player);