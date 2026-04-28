<?php
header("Content-Type: application/json");
include "db.php";

$action = $_GET["action"] ?? "";

if ($action === "get") {
    $income = [];
    $expenses = [];

    $incomeResult = $conn->query("SELECT * FROM income ORDER BY income_id DESC");
    while ($row = $incomeResult->fetch_assoc()) {
        $income[] = $row;
    }

    $expenseResult = $conn->query("
        SELECT expenses.*, categories.category_name 
        FROM expenses
        LEFT JOIN categories ON expenses.category_id = categories.category_id
        ORDER BY expense_id DESC
    ");

    while ($row = $expenseResult->fetch_assoc()) {
        $expenses[] = $row;
    }

    echo json_encode([
        "income" => $income,
        "expenses" => $expenses
    ]);
}

if ($action === "addIncome") {
    $source = $_POST["source"];
    $amount = $_POST["amount"];
    $date = $_POST["date"];

    $stmt = $conn->prepare("INSERT INTO income (source, amount, income_date) VALUES (?, ?, ?)");
    $stmt->bind_param("sds", $source, $amount, $date);
    $stmt->execute();

    echo json_encode(["success" => true]);
}

if ($action === "addExpense") {
    $title = $_POST["title"];
    $amount = $_POST["amount"];
    $categoryId = $_POST["category_id"];
    $date = $_POST["date"];

    $stmt = $conn->prepare("INSERT INTO expenses (title, amount, category_id, expense_date) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("sdis", $title, $amount, $categoryId, $date);
    $stmt->execute();

    echo json_encode(["success" => true]);
}

if ($action === "deleteIncome") {
    $id = $_POST["id"];
    $stmt = $conn->prepare("DELETE FROM income WHERE income_id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    echo json_encode(["success" => true]);
}

if ($action === "deleteExpense") {
    $id = $_POST["id"];
    $stmt = $conn->prepare("DELETE FROM expenses WHERE expense_id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    echo json_encode(["success" => true]);
}
?>