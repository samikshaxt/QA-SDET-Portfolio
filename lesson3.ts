const isLoggedIn: boolean = true;
const cartCount: number = 0;

// AND: both must be true
if (isLoggedIn && cartCount > 0) {
  console.log("Proceed to checkout");
} else {
  console.log("Cannot checkout");
}

// OR: at least one must be true
const browser: string = "firefox";
if (browser === "chromium" || browser === "firefox") {
  console.log("Supported browser");
} else {
  console.log("Browser not supported");
}

// NOT: flips the answer
if (!isLoggedIn) {
  console.log("Please log in first");
} else {
  console.log("Welcome back");
}