import { useStore } from "../store";

export default function Profile() {
  const { user } = useStore();

  if (!user) return <p>You are not logged in</p>;

  return (
    <div>
      <h2>Profile</h2>
      <p>Email: {user.email}</p>
    </div>
  );
}
