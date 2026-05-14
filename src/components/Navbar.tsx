import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../app/store";
import { logout } from "../features/auth/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();

  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  return (
    <div
      style={{
        padding: "15px",
        background: "#222",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h3>Redux Demo</h3>

      {
        isAuthenticated ? (
          <div>
            Welcome {user?.username}

            <button
              onClick={() => dispatch(logout())}
              style={{ marginLeft: "10px" }}
            >
              Logout
            </button>
          </div>
        ) : (
          <div>Please Login</div>
        )
      }
    </div>
  );
};

export default Navbar;