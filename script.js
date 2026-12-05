const currentYear = new Date().getFullYear();
document.getElementById("year").textContent = currentYear;

function darkMode() {
    var element = document.body;
    element.classList.toggle("dark-mode");
}

function change() {
    var element = document.getElementById("dark-button");
    if (element.value == "Dark Mode") element.value = "Light Mode";
    else (element.value = "Dark Mode")
}

$(document).ready(function () {
    $('#menu li').hover(
        function () {
            $('ul', this).slideDown("fast");
        }, function () {
            $('ul', this).hide();
        });
});

$('#menu li').has('ul').children('a').on('touchstart', function(e) {
    var $dropdown = $(this).siblings('ul');
    if ($dropdown.is(':hidden')) {
        e.preventDefault();
        $('#menu li ul').not($dropdown).hide();
        $dropdown.show();
    }
});