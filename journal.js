// Greet a user by name
function greet(name) {
	return "Hello, " + name + "!";
}

// Check if a password is long enough to be considered safe
function checkPasswordLength(password) {
	if (password.length >= 8) {
		return "Password length is OK.";
	} else {
		return "Password is too short. Use at least 8 characters.";
	}
}

// Hide a password by replacing every character with a star
function maskPassword(password) {
	let masked = "";
	for (let i = 0; i < password.length; i++) {
		masked = masked + "*";
	}
	return masked;
}

// Warn the user if a username looks like a phishing attempt
// (real support accounts usually don't have words like "admin" or "support" plus numbers)
function isSuspiciousUsername(username) {
	let lowered = username.toLowerCase();
	if (lowered.includes("admin") || lowered.includes("support")) {
		return true;
	}
	return false;
}

// Count how many failed login attempts are in a list
// Example: countFailedLogins(["success", "fail", "fail"]) returns 2
function countFailedLogins(attempts) {
	let failedCount = 0;
	for (let i = 0; i < attempts.length; i++) {
		if (attempts[i] === "fail") {
			failedCount = failedCount + 1;
		}
	}
	return failedCount;
}

// Generate a random 4-digit PIN code as a string
function generatePin() {
	let pin = "";
	for (let i = 0; i < 4; i++) {
		let digit = Math.floor(Math.random() * 10);
		pin = pin + digit;
	}
	return pin;
}
