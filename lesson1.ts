export{};
const siteName: string = "SauceDemo";
let passedTests: number = 0;
const isLoggedIn : boolean = false;

console.log(siteName);
console.log(passedTests);
console.log(isLoggedIn);

passedTests = 5;
console.log(passedTests);

const browsers : string[] = ["chromium", "firefox", "webkit"];
console.log(browsers);
console.log(browsers[0]);
console.log(browsers.length);

const user: string = "satiwari";
const attempt : number = 3;
console.log(`Logging in as ${user}, attempt ${attempt}`);