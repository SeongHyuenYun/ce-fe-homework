export default async function Dashboard() {
    const data = await fetch("http://localhost:3000/api/issues");
    const issues = await data.json();
    console.log(issues);
    return <div>Dashboard</div>;
}