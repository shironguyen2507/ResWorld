<?php
// Kết nối đến CSDL
$db = new mysqli("localhost", "root", "", "ResWorldDB", 3307);

// Đọc dữ liệu JSON được gửi từ JavaScript
$data = json_decode(file_get_contents("php://input"), true);

// Trích xuất các thông tin
$email = $data['email'];
$score = intval($data['score']);
$game = $data['game'] ?? 'Tetris';

// Tìm ID người chơi theo email
$stmt = $db->prepare("SELECT id FROM players WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$stmt->bind_result($player_id);
$stmt->fetch();
$stmt->close();

// Nếu tìm thấy người chơi → lưu điểm
if ($player_id) {
    $stmt = $db->prepare("INSERT INTO scores (player_id, game_name, score) VALUES (?, ?, ?)");
    $stmt->bind_param("isi", $player_id, $game, $score);
    $stmt->execute();
    echo "Score saved!";
} else {
    echo "Player not found!";
}
?>
