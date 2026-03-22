import { headers } from 'next/headers';

export default async function Hello() {
    const headersList = await headers();
    const host = headersList.get('host');
    const url = `http://${host}/api/hello?name=Next.js`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Failed to fetch data");
    }
    const data = await response.json();
    console.log("Received data from API:", data);
    return <h1>{data.message}</h1>
}