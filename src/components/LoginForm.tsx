import React, { useState } from "react";
import axios from "axios";
import { getApiUrl, API_CONFIG } from "../config/api";
import { useNavigate } from "react-router-dom";

interface LoginResponseData {
  message?: string;
  data?: {
    token?: string;
  };
}

interface LoginFormProps {}

const LoginForm: React.FC<LoginFormProps> = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      console.log("Login attempt:", formData);

      // API call to login endpoint
      const response = await axios.post<LoginResponseData>(
        getApiUrl(API_CONFIG.ENDPOINTS.LOGIN),
        {
          username: formData.username,
          password: formData.password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          validateStatus: (status) => status >= 200 && status < 500,
        }
      );

      console.log("Login response status:", response.status);
      console.log("Login response data:", response.data);
      console.log("Response headers:", response.headers);

      // Check if login was successful (200 OK)
      if (response.status === 200) {
        console.log("Login successful!");

        // Store token if provided
        if (response.data?.data?.token) {
          localStorage.setItem("authToken", response.data.data.token);
        }

        // Redirect to main page
        navigate("/main");
      } else {
        // Handle non-200 responses
        if (response.data?.message) {
          setError(response.data.message);
        } else {
          setError(
            `Login failed with status ${response.status}. Please try again.`
          );
        }

        console.error("Login error details:", {
          status: response.status,
          data: response.data,
          headers: response.headers,
        });
      }
    } catch (err: any) {
      console.error("Login network error:", err);

      if (err.response) {
        // Server responded with non-2xx status
        setError(
          err.response.data?.message ||
            `Server error: ${err.response.status} - ${err.response.statusText}`
        );
      } else if (err.request) {
        // Request made but no response
        setError("No response from server. Please check your connection.");
      } else {
        // Other errors
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form-content">
      <div className="form-group">
        <label htmlFor="username">Username</label>
        <input
          type="text"
          id="username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
          placeholder="Enter your username"
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          placeholder="••••••••"
          autoComplete="current-password"
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      <button type="submit" className="auth-button" disabled={isLoading}>
        {isLoading ? "Logging in..." : "Login"}
      </button>

      <div className="form-footer">
        <a href="#" className="forgot-password">
          Forgot password?
        </a>
      </div>
    </form>
  );
};

export default LoginForm;
