let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },
    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }
];
let choice;
do {
    choice = +prompt(`--- FOOTBALL MANAGER PRO ---
1. Xem đội hình
2. Thêm cầu thủ
3. Tìm kiếm (theo ID)
4. Cập nhật bàn thắng
5. Xóa cầu thủ (Chuyển nhượng)
0. Thoát`);

    switch (choice) {
        case 1:
            console.log("--- DANH SÁCH ĐỘI BÓNG ---");
            squad.forEach(player => {
                console.log(`Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`);
            });
            break;

        case 2:
            let name = prompt("Mời bạn nhập tên cầu thủ");
            let goal = +prompt("Mời nhập số bàn thắng cầu thủ");
            let pos = prompt("Mời bạn nhập vị trí đá cầu thủ");
            let newPlayer = {
                id: squad.length > 0 ? squad[squad.length - 1].id + 1 : 1,
                name: name,
                goals: goal,
                position: pos
            };
            squad.push(newPlayer);
            console.log("Đã thêm cầu thủ mới thành công");
            break;

        case 3:
            let searchId = +prompt("Mời bạn nhập ID cầu thủ cần xem");
            let foundPlayer = squad.find(player => player.id === searchId);
            if (foundPlayer) {
                console.log("Thông tin chi tiết:", foundPlayer);
            } else {
                console.log("Không tìm thấy");
            }
            break;

        case 4:
            let updateId = +prompt("Mời nhập ID cầu thủ vừa ghi bàn");
            let playerUpdate = squad.find(player => player.id === updateId);
            if (playerUpdate) {
                playerUpdate.goals += 1;
                console.log(`Đã cập nhật bàn thắng cho cầu thủ [${playerUpdate.name}] thành [${playerUpdate.goals}]`);
            } else {
                console.log("Không tìm thấy cầu thủ với ID này");
            }
            break;

        case 5:
            let deleteId = +prompt("Mời nhập ID cầu thủ cần xóa khỏi đội");
            let deleteIndex = squad.findIndex(player => player.id === deleteId);
            if (deleteIndex !== -1) {
                let removedPlayer = squad.splice(deleteIndex, 1);
                console.log(`Đã xóa cầu thủ [${removedPlayer[0].name}] khỏi đội bóng`);
            } else {
                console.log("Không tìm thấy ID cầu thủ cần xóa");
            }
            break;

        case 0:
            console.log("Cảm ơn bạn đã sử dụng chương trình!");
            break;

        default:
            console.log("Lựa chọn không hợp lệ!");
            break;
    }
} while (choice !== 0);