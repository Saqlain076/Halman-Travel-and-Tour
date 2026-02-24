document.addEventListener("DOMContentLoaded", function () {
    updateNavbar();
});

function updateNavbar() {
    let user = JSON.parse(localStorage.getItem("currentUser"));

    if (user) {
        console.log("Logged in as:", user.name);
    }
}
function toggleMenu(){
    let nav = document.getElementById("navLinks");
    if(nav.style.display === "flex"){
        nav.style.display = "none";
    }else{
        nav.style.display = "flex";
    }
}
function bookService(serviceName, price) {

    let user = JSON.parse(localStorage.getItem("currentUser"));

    if (!user) {
        alert("Please Login First!");
        window.location.href = "login.html";
        return;
    }

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    let bookingDetails = {
        user: user.email,
        service: serviceName,
        price: price,
        bookingDate: new Date().toLocaleString()
    };

    bookings.push(bookingDetails);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    processPayment(price);
}


function processPayment(amount) {
    let confirmPayment = confirm("Proceed to payment of $" + amount + " ?");

    if (confirmPayment) {
        alert("Payment Successful! Booking Confirmed 🎉");
    } else {
        alert("Payment Cancelled.");
    }
}

function bookStay() {
    let select = document.getElementById("stayDuration");
    let price = select.options[select.selectedIndex].value;
    bookService("Hotel Stay", price);
}

function bookFlight() {
    let select = document.getElementById("flightClass");
    let price = select.options[select.selectedIndex].value;
    bookService("Flight Ticket", price);
}

function bookCar() {
    let select = document.getElementById("carDuration");
    let price = select.options[select.selectedIndex].value;
    bookService("Car Rental", price);
}