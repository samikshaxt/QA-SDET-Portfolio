export {};
const msg = "  Epic sadface: Username is required  ";
console.log(msg.trim());
console.log(msg.trim().length);
console.log("Login".toUpperCase());
console.log("LOGIN".toLowerCase());
console.log(msg.includes("required"));
console.log("https://saucedemo.com/inventory.html".startsWith("https"));
console.log("report.pdf".endsWith(".pdf"));   
console.log("Hello World".replace("World", "TypeScript"));
console.log("a-b-c".replaceAll("-", "/"));   
const word = "TypeScript";
console.log(word.slice(0,4));
console.log(word.slice(4));
console.log(word[0]);
const csv = "admin,guest,tester";
const users = csv.split(",");
console.log(users);
console.log(users.join("|"));
console.log(Number("45.78") + 1); 

function extractPrice(label: string) : number
{
const word_1 = label.split("$")[1];
return(Number(word_1));
}
console.log(extractPrice("Total: $45.99"));  // 45.99
console.log(extractPrice("Total: $8.00"));   // 8

function countWords(sentence: string) : number
{
    const words = sentence.trim().split(" ")
    return words.length;
}
console.log(countWords("Playwright is a testing tool"));  
console.log(countWords("Hello")); 

function capitalizeWords(sentence: string) : string
{
    let words = sentence.trim().split(" ");
    for(let i = 0; i < words.length; i++)
    {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
} 
console.log(capitalizeWords("login with valid user"));



    