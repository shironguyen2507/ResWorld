<?php
// Kết nối CSDL
$db = new mysqli("localhost", "root", "", "ResWorldDB", 3307);

// Lấy dữ liệu từ form (gửi bằng POST)
$email = $_POST['email'];
$password = $_POST['password'];
$player_name = $_POST['player_name'];
$avatar_url = $_POST['avatar_url'];

// Kiểm tra email đã tồn tại chưa
$stmt = $db->prepare("SELECT id FROM players WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$stmt->store_result();

if ($stmt->num_rows > 0) {
    echo "Email already exists!";
    exit;
}
$stmt->close();

// Mã hóa mật khẩu rồi thêm người chơi mới
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);
$stmt = $db->prepare("INSERT INTO players (email, password, player_name, avatar_url) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $email, $hashedPassword, $player_name, $avatar_url);
$stmt->execute();
$stmt->close();

echo "Sign Up Successful!";
?>
