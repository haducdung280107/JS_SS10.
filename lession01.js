const player={
    name:"Messi",
    position:"Forward",
    age:36,
    goals:25,
    assists:15,
};
const showPlayerInfo = (playerObj)=>{
    const total=playerObj.goals + playerObj.assists;
console.log("Tên :",playerObj.name);
console.log("Vị trí :",playerObj.position);
console.log("Tuổi :",playerObj.age);
console.log("Bàn thắng mùa này :",playerObj.goals);
console.log("Kiến tạo mùa này :",playerObj.assists);
console.log("Tổng đóng góp :",total);
};
showPlayerInfo(player);