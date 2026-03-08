export default async function Users() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  const users = await response.json();

  console.log(users);
  return (
    <div>
      {users.map((user: { id: number; name: string }) => (
        <h3 key={user.id}>{user.name}</h3>
      ))}
    </div>
  );
}
