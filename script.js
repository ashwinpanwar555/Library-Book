
function bookSeat() {
    alert("Welcome! Seat booking will start soon.");
}

// Creating seats
const defaultSeats = [
    { id: 1, booked: false },
    { id: 2, booked: true },
    { id: 3, booked: false },
    { id: 4, booked: false },
    { id: 5, booked: false },
    { id: 6, booked: true },
    { id: 7, booked: false },
    { id: 8, booked: false }
];

let seats = JSON.parse(localStorage.getItem("seats")) || defaultSeats;

let selectedSeat = null;

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

function saveData() {
    localStorage.setItem("seats", JSON.stringify(seats));
    localStorage.setItem("bookings", JSON.stringify(bookings));
}

// Display seats on website
function displaySeats() {

    const seatGrid = document.getElementById("seatGrid");

    seatGrid.innerHTML = "";

    seats.forEach(function(seat) {

        const button = document.createElement("button");

        button.innerText = seat.id;
        button.classList.add("seat");

        if (seat.booked == true) {

            button.classList.add("occupied");
            button.disabled = true;

        } else {

            button.classList.add("available");

            button.onclick = function() {
                selectSeat(seat.id);
            };
        }

        if (selectedSeat == seat.id) {
            button.classList.remove("available");
            button.classList.add("selected");
        }

        seatGrid.appendChild(button);

    });
}

// Select a seat
function selectSeat(id) {

    selectedSeat = id;

    document.getElementById("selectedSeat").innerText =
        "Selected Seat: " + id;

    document.getElementById("confirmBtn").disabled = false;

    displaySeats();
}

// Confirm booking

function confirmBooking() {

    if (selectedSeat == null) {
        return;
    }

    const date = document.getElementById("bookingDate").value;
    const time = document.getElementById("bookingTime").value;

    if (date == "" || time == "") {
        alert("Please select date and time!");
        return;
    }

    const bookedSeatId = selectedSeat;

    const seat = seats.find(function(s) {
        return s.id == selectedSeat;
    });

    if (seat != null) {
        seat.booked = true;
    }

    // Add booking to history
    bookings.push({
        seat: bookedSeatId,
        date: date,
        time: time
    });
    saveData();

    selectedSeat = null;

    document.getElementById("selectedSeat").innerText =
        "No seat selected";

    document.getElementById("confirmBtn").disabled = true;

    document.getElementById("message").innerText =
        "Seat booked successfully!";

    displaySeats();
    displayBookings();
}

// Display booking history
function displayBookings() {

    const history = document.getElementById("bookingHistory");

    history.innerHTML = "";

    if (bookings.length == 0) {
        history.innerText = "No bookings yet.";
        return;
    }

    bookings.forEach(function(booking, index) {

        const item = document.createElement("p");

        item.innerText =
            "Seat: " + booking.seat +
            " | Date: " + booking.date +
            " | Time: " + booking.time;

        const cancelBtn = document.createElement("button");

        cancelBtn.innerText = "Cancel Booking";
        cancelBtn.classList.add("cancel-btn");

        cancelBtn.onclick = function() {
            cancelBooking(index);
        };

        history.appendChild(item);
        history.appendChild(cancelBtn);

    });
}
// Cancel booking
function cancelBooking(index) {

    const booking = bookings[index];

    const seat = seats.find(function(s) {
        return s.id == booking.seat;
    });

    if (seat != null) {
        seat.booked = false;
    }

    bookings.splice(index, 1);
    saveData();

    document.getElementById("message").innerText =
        "Booking cancelled successfully!";

    displaySeats();
    displayBookings();
}
// Run functions when website loads
displaySeats();
displayBookings();
// Show logged-in user
const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (loggedInUser) {
    document.getElementById("welcomeUser").innerText =
        "Welcome, " + loggedInUser.name;
}

// Logout function
function logout() {
    localStorage.removeItem("loggedInUser");

    window.location.href = "login.html";
}



