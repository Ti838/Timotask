<?php
/**
 * TimoTask | Backend API
 * Contains ONLY PHP logic. No HTML allowed here.
 */
require_once '../config/db.php';
header('Content-Type: application/json');

$action = $_GET['action'] ?? '';

try {
    switch ($action) {
        case 'fetch':
            $stmt = $pdo->query("SELECT * FROM tasks ORDER BY created_at DESC");
            echo json_encode($stmt->fetchAll());
            break;

        case 'add':
            if ($_SERVER['REQUEST_METHOD'] === 'POST' && !empty($_POST['title'])) {
                $stmt = $pdo->prepare("INSERT INTO tasks (title) VALUES (?)");
                $stmt->execute([$_POST['title']]);
                echo json_encode(['success' => true]);
            }
            break;

        case 'toggle':
            if (isset($_POST['id'])) {
                $stmt = $pdo->prepare("SELECT status FROM tasks WHERE id = ?");
                $stmt->execute([$_POST['id']]);
                $task = $stmt->fetch();
                if ($task) {
                    $newStatus = ($task['status'] === 'pending') ? 'completed' : 'pending';
                    $update = $pdo->prepare("UPDATE tasks SET status = ? WHERE id = ?");
                    $update->execute([$newStatus, $_POST['id']]);
                    echo json_encode(['success' => true]);
                }
            }
            break;

        case 'delete':
            if (isset($_POST['id'])) {
                $stmt = $pdo->prepare("DELETE FROM tasks WHERE id = ?");
                $stmt->execute([$_POST['id']]);
                echo json_encode(['success' => true]);
            }
            break;

        case 'clear':
            $pdo->query("DELETE FROM tasks");
            echo json_encode(['success' => true]);
            break;

        default:
            echo json_encode(['error' => 'Invalid action']);
            break;
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>