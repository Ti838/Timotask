<?php
/**
 * TimoTask | Task Manager Controller
 * Separates data logic from HTML presentation
 */

// 1. Load Database Configuration
require_once 'config/db.php';

// 2. Data Fetching Logic
try {
    $stmt = $pdo->query("SELECT * FROM tasks ORDER BY created_at DESC");
    $tasks = $stmt->fetchAll();
} catch (PDOException $e) {
    die("Error fetching tasks: " . $e->getMessage());
}

// 3. UI Presentation (Modular Templates)
include 'includes/header.php';
include 'views/home.view.php';
include 'includes/footer.php';
?>