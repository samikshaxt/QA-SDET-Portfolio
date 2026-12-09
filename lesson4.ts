function printTable(input : number):void
{
    console.log(`Multiplication table for ${input}:`);
	for(let i=1;i<=10;i++)
	{
		console.log(`${input}*${i} = ${input*i}`);
	}
}
printTable(7);
printTable(12);