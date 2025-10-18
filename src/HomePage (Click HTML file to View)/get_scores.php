<?php
header('Content-Type: application/json');
$db = new mysqli("localhost", "root", "", "ResWorldDB", 3307);

// Truy vấn: lấy điểm cao nhất của mỗi người chơi
$sql = "SELECT player_name, avatar_url, MAX(score) AS max_score
        FROM players
        JOIN scores ON players.id = scores.player_id
        GROUP BY players.id
        ORDER BY max_score DESC
        LIMIT 10";

$result = $db->query($sql);
$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
?>
