const browsers: string[] = ["chromium", "firefox", "webkit"];
const fruits: string[] = ["apple","banana","chikoo"];

function lastItem(items: string[]): string
{
	return items[items.length-1];
}

console.log(lastItem(browsers));