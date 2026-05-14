import { useSelector } from "react-redux";
import { type RootState } from "../app/store";

const Profile = () => {
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Profile</h2>

      <p>Authenticated: {isAuthenticated ? "Yes" : "No"}</p>

      <p>Username: {user?.username}</p>
    </div>
  );
};

export default Profile;