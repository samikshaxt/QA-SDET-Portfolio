/*function printTable(input : number):void
{
    console.log(`Multiplication table for ${input}:`);
	for(let i=1;i<=10;i++)
	{
		console.log(`${input}*${i} = ${input*i}`);
	}
}
printTable(7);
printTable(12);*/

function factorial(input : number ) : number
{
let result = 1;
	for(let i=input ; i>=1 ; i--)
	{
		result = result*i
	}
	return(result)

}
console.log(factorial(5))  // 120	
console.log(factorial(3))  // 6
console.log(factorial(1))  // 1
console.log(factorial(0))  // 1