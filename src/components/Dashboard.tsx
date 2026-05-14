import { useSelector } from "react-redux";
import { type RootState } from "../app/store";

const Dashboard = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      <p>User from Redux Store:</p>

      <h3>{user?.username}</h3>
    </div>
  );
};

export default Dashboard;