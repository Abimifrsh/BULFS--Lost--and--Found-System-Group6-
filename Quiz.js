// Function to return the name of a month
function getMonthName(number) {

    // Array containing the names of all twelve months
    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];

    // Check whether the number is valid
    if (Number.isInteger(number) && number >= 1 && number <= 12) {
        return months[number - 1];
    } else {
        return "Invalid Month";
    }
}

// Export the function
module.exports = getMonthName;