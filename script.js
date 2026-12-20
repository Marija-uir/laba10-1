$(document).ready(() => {
    $("#changeBtn").click(() => {
        $("#title").text("Мой список дел");
        $("#taskList").append("<li>Изучить jQuery</li>");
        $("#taskList li:nth-child(even)").css("background-color", "lightgray");
        $("#taskList li:nth-child(odd)").css("background-color", "white");
    });
    $("#name").blur(() => {
        if ($("#name").val().trim() === "") {
            $("#name").css("border", "1px solid red");
        } else {
            $("#name").css("border", "");
        }
    });
    $("#form").submit(event => {
        event.preventDefault();
        let name = $("#name").val().trim();
        if (name === "") {
            $("#name").css("border", "1px solid red");
            return;
        }
        $("#greeting").text("Привет, " + name + "!");
    });
});