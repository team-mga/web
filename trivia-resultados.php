<?php
header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');

// Consultar únicamente la clasificación pública de la trivia del Team MGA.
$context = stream_context_create(['http' => [
    'timeout' => 5,
    'follow_location' => 0,
    'ignore_errors' => true,
]]);
$json = @file_get_contents('https://team-mga.com/trivia/api/ranking', false, $context, 0, 2097152);
$status = $http_response_header[0] ?? '';
if (preg_match('/^HTTP\/\S+ 403\b/', $status)) {
    http_response_code(403);
    exit;
}
if ($json === false || !preg_match('/^HTTP\/\S+ 200\b/', $status) || !is_array(json_decode($json, true))) {
    http_response_code(502);
    exit;
}
echo $json;
