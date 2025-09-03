import React, { useState } from "react";
import axios from "axios";
import {
  getApiUrl,
  API_CONFIG,
  testApiConnection,
  testEndpoints,
} from "../config/api";

interface RegisterFormProps {
  onSuccess?: () => void;
  onSwitchToLogin?: () => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({
  onSuccess,
  onSwitchToLogin,
}) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    // Password validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      setIsLoading(false);
      return;
    }

    // Password length validation
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      setIsLoading(false);
      return;
    }

    try {
      // Prepare data for API
      const registerData = {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        password: formData.password,
      };

      console.log("Register attempt:", registerData);
      console.log("Full API URL:", getApiUrl(API_CONFIG.ENDPOINTS.REGISTER));

      // Test different endpoints first
      console.log("Testing different endpoints...");
      await testEndpoints();

      // API call to register endpoint
      const response = await axios.post(
        getApiUrl(API_CONFIG.ENDPOINTS.REGISTER),
        registerData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          validateStatus: (status) => status >= 200 && status < 500,
        }
      );

      console.log("Full response details:", {
        status: response.status,
        headers: response.headers,
        data: response.data,
      });

      // Handle successful response (2xx status codes)
      if (response.status >= 200 && response.status < 300) {
        console.log("Registration successful! Redirecting to login...");
        // Immediately trigger parent navigation
        onSwitchToLogin?.();
      } else if (response.status !== 401) {
        // Skip error for auth challenges
        // Handle unexpected response
        setError(
          (response.data as any)?.message ||
            "Registration failed. Please try again."
        );
      }
    } catch (err: any) {
      console.error("Registration error:", err);
      console.error("Error response:", err.response);
      console.error("Error status:", err.response?.status);
      console.error("Error data:", err.response?.data);
      console.error("Error headers:", err.response?.headers);

      // Handle different error types
      if (err.code === "NETWORK_ERROR" || err.message === "Network Error") {
        setError("Network error. Please check your connection and try again.");
      } else if (err.response?.status === 403) {
        setError(
          "Access forbidden. Please check if the endpoint is correct or contact support."
        );
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.status === 400) {
        setError("Invalid registration data. Please check your information.");
      } else if (err.response?.status === 409) {
        setError("Email already exists. Please use a different email.");
      } else if (err.response?.status === 500) {
        setError("Server error. Please try again later.");
      } else if (err.response?.status === 404) {
        setError("API endpoint not found. Please contact support.");
      } else {
        setError(`Registration failed: ${err.message || "Unknown error"}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form-content">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="firstName">Name</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            placeholder="Your first name"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="example@email.com"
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
        />
      </div>

      <div className="form-group">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          placeholder="••••••••"
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      <button type="submit" className="auth-button" disabled={isLoading}>
        {isLoading ? "Creating account..." : "Register"}
      </button>

      <div className="form-footer">
        <p className="terms-text">
          By registering, you agree to our <a href="#">Terms of Service</a> and{" "}
          <a href="#">Privacy Policy</a>.
        </p>
      </div>
    </form>
  );
};

export default RegisterForm;
