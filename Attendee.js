const attendee = {
    attendeeId: "T001",
    name: "Alice Smith",
    event: "JavaScript Conference",
    ticketType: "VIP",
    ticketPrice: 150.00
};

// Log attendee name
function logAttendeeName(attendee) {
    console.log(attendee.name);
}

// Log ticket price
function logTicketPrice(attendee) {
    console.log(attendee.ticketPrice);
}

// Update ticket type
function updateTicketType(attendee, newType) {
    attendee.ticketType = newType;
}

// Remove event property
function removeEventProperty(attendee) {
    delete attendee.event;
}

// Add checkedIn property
function addCheckedInProperty(attendee) {
    attendee.checkedIn = true;
}