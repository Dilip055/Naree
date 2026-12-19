import axios from "axios";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router"; // Correct import
import { toast } from "react-toastify";

const SignUp = () => {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    setFocus,
    reset
  } = useForm();

  useEffect(() => {
    setFocus("username"); 
  }, []); 

  const handleForm = async (data) => {
    try {
      await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/auth/register`,
        data, { withCredentials: true }
      );
      console.log(data)
      toast.success("User registered successfully");
      reset();
      navigate('/login')
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
      console.error(err);
    }
  };

  return (
    <div className="register">
      <div className="main-container">
        <div className="form-wrapper">
          <div className="form-content">
            <form className="form signup-form" onSubmit={handleSubmit(handleForm)}>
              <h2>Create Account</h2>
              <p>Sign up to explore new opportunities</p>

              {/* Username Input */}
              <div className="input-group" style={{ marginBottom: "0px" }}>
                <input
                  type="text"
                  placeholder="Username"
                  {...register("username", {
                    required: "Username is required",
                    maxLength: { value: 15, message: "Username should not exceed 15 characters" },
                  })}
                  onBlur={() => trigger("username")}
                />
                <span className="input-icon">👤</span>
              </div>
              {errors.username && <span className="text-danger">{errors.username.message}</span>}

              {/* Email Input */}
              <div className="input-group" style={{ marginTop: "10px", marginBottom: "0px" }}>
                <input
                  type="text"
                  placeholder="Email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^\S+@\S+$/, message: "Invalid email address" },
                  })}
                  onBlur={() => trigger("email")}
                />
                <span className="input-icon">📧</span>
              </div>
              {errors.email && <span className="text-danger">{errors.email.message}</span>}

              {/* Password Input */}
              <div className="input-group" style={{ marginTop: "10px", marginBottom: "0px" }}>
                <input
                  type="password"
                  placeholder="Password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 6, message: "Password should be at least 6 characters" },
                  })}
                  onBlur={() => trigger("password")}
                />
                <span className="input-icon">🔒</span>
              </div>
              {errors.password && <span className="text-danger">{errors.password.message}</span>}

              <button type="submit" className="btn-main mt-3">Sign Up</button>

              <p className="switch-text">
                Already have an account?{" "}
                <NavLink to="/login" className="toggle-form">
                  Login
                </NavLink>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
