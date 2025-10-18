<?php
session_start();
$db = new mysqli("localhost", "root", "", "ResWorldDB", 3307);

$email = $_POST['email'];
$password = $_POST['password'];

$stmt = $db->prepare("SELECT id, password, player_name FROM players WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$stmt->store_result();

if ($stmt->num_rows == 1) {
    $stmt->bind_result($id, $hashedPassword, $playerName);
    $stmt->fetch();

    if (password_verify($password, $hashedPassword)) {
        $_SESSION['player_id'] = $id;
        $_SESSION['email'] = $email;
        $_SESSION['player_name'] = $playerName;
        echo "Sign In Successful!";
    } else {
        echo "Wrong password!";
    }
} else {
    echo "Email not found!";
}
$stmt->close();
?>
