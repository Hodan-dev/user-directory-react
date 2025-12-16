export default function UserCard({ user }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="font-semibold">{user.name}</h3>
      <p className="text-sm">{user.email}</p>
      <p className="text-sm text-gray-600">{user.company.name}</p>
    </div>
  );
}
