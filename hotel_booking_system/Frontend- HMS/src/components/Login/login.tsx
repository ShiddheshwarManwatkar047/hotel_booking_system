import React, { useContext, useEffect, useState } from "react";
import { Link, useHistory } from "react-router-dom";
import "./login.css";
import UserContext from "../../context/UserContext";
import axios from "axios";
import { login } from "../../utils/apiUrl";
import { userIsAdmin, userIsGuest } from "../../utils/utils";
import LoadingIndicator from "../LoadingIndicator/LoadIndicator";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const history = useHistory();
  const { setUser } = useContext(UserContext);

  useEffect(() => {
    setUser(null);
    localStorage.clear();
  }, []);

  const handleSubmit = async () => {
    if (!email || !password) {
      alert("Email and Password required");
      return;
    }

    try {
      setIsLoading(true);

      const response = await axios.post(login, {
        email,
        password,
      });

      const data = response.data;

      // save user
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data.user ? data.user : data);

      // redirect logic
      if (data.hotelId) {
        localStorage.setItem("hotelId", data.hotelId);
        history.push("/dashboard");
        return;
      }

      if (userIsGuest() || userIsAdmin()) {
        history.push("/home");
      }
    } catch (error) {
      alert("Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login">
      {isLoading && <LoadingIndicator />}

      <div className="align">
        <div className="grid">
          <div className="form login">
            <h2 className="login-heading">Login Here!</h2>

            <div className="form__field">
              <input
                type="email"
                placeholder="Email"
                className="form__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form__field">
              <input
                type="password"
                placeholder="Password"
                className="form__input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="form__field">
              <button type="button" onClick={handleSubmit}>
                Sign In
              </button>
            </div>
          </div>

          <p className="text--center">
            Not a member? <Link to="/signup">Sign up now</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
