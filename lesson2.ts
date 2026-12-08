export {};
function sayHello(): void {
    console.log("Hello from my first function!");
}

sayHello();
sayHello();

function greetUser(name: string): void {
    console.log(`Welcome, ${name}!`);
}
greetUser("Alice");
greetUser("Bob");
function add(a: number, b: number): number {
    return a + b;
}

const result: number = add(10, 5);
console.log(add(3, 4));
console.log(result);