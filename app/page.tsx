import Counter from "./components/Counter";
import Hello from "./components/Hello";

interface User {
  name: string,
  age: number,
  male: string,
  email: string
}

async function getUser() {
  await new Promise(r => setTimeout(r, 1000));
  const res = await fetch('https://jsonplaceholder.typicode.com/users/1', {
    // cache: 'no-store' // 禁用缓存，确保每次请求都是最新的 (动态渲染)
  })
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

async function getInfo() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    // cache: 'no-store'
  })
  if (!res.ok) throw new Error("Failed to fetch")
  return res.json()
}

export default async function Home() {
  const user = await getUser()
  const info = await getInfo()
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>User Profile (Server Side)</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <small>Fetched at: {new Date().toLocaleTimeString()}</small>
      <Counter />
      <Hello />
    </div>
  );
}
