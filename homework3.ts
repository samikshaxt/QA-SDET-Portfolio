export{}
function responseRate(ms : number): string
{
	if(ms<500)
	{
		return "Excellent";
	}
	else if(ms<=1499 && ms>=500)
	{
		return "Good";
	}
	else if(ms<=2999 && ms>1499)
	{
		return "Slow";
	}
	else
	{
		return "Critical";
	}
}

console.log(responseRate(200))   // Excellent
console.log(responseRate(499))  // Excellent
console.log(responseRate(500))  // Good
console.log(responseRate(1499))  // Good
console.log(responseRate(1500)) // Slow
console.log(responseRate(2999)) // Slow
console.log(responseRate(3000)) // Critical
console.log(responseRate(8000)) // Critical