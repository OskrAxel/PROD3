<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Headers: X-API-KEY, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Request-Method");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Allow: GET, POST, OPTIONS, PUT, DELETE");

// Get the database name
$database = 'bqefbo_bqef_2';

// Create the backup file name with the current date and time
$backup_file = $database.'_' . date("Y-m-d-H-i-s") . '.sql';

// Define the mysqldump command with the full path to the backup file
$cmd = 'mysqldump --host=localhost --user=bqefbo_root --password=@lcides123$ ' . $database . ' > ' . __DIR__ . '/backup/' . $backup_file;

// Execute the command
exec($cmd);

// Output the backup file to the browser
header('Content-Type: application/octet-stream');
header('Content-Disposition: attachment; filename="' . $backup_file . '"');
header('Content-Transfer-Encoding: binary');
header('Expires: 0');
header('Cache-Control: must-revalidate, post-check=0, pre-check=0');
header('Pragma: public');
header('Content-Length: ' . filesize(__DIR__ . '/backup/' . $backup_file));
readfile(__DIR__ . '/backup/' . $backup_file);

// // Delete the backup file after downloading
// unlink(__DIR__ . '/backup/' . $backup_file);
exit;
?>