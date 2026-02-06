<?php
require("config.php");
header("Content-Type:application/json");
if (isset($_GET['book_id']) && $_GET['book_id'] != "") {
    $id = $_GET['book_id'];
    require("connect.php");
    $result = mysqli_query(
       $link,"SELECT * FROM books WHERE book_id=$id"
    );
    if (mysqli_num_rows($result) > 0) {
        $row = mysqli_fetch_array($result, MYSQLI_ASSOC);
        $etitle = $row["title"];
        $eauthor = $row["author"];
        $eprice = $row["price"];
        $estock = $row["stock"];
        response($etitle,$eauthor,$eprice,$estock);
        require("unconn.php");
    } else {
        response(NULL, NULL, 200, "No Record Found");    
    }
} else {
    response(NULL, NULL, 400, "Invalid Request"); 
}
function response($id,$etitle,$eauthor,$eprice,$estock)
{

   $result = array("book_id"=> $id, "title"=>$etitle, "author"=> $eauthor, "price"=>$eprice , "stock"=$estock);

    echo json_encode($result, JSON_UNESCAPED_UNICODE);

}
?>
