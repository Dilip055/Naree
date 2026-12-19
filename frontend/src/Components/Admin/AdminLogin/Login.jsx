import axios from 'axios';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const Login = () => {
  const redirect = useNavigate();
  const { handleSubmit, register, formState: { errors }, trigger, setFocus } = useForm();

  const handleForm = async (data) => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/api/auth/login`, data);
      
      if (res.status === 200) {
        localStorage.setItem('token', res.data.token);
        toast.success('Login Successful!'); 
        redirect("/")  
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed! ❌');
    } 
  };

  useEffect(() => {
    setFocus('email'); 
  }, [setFocus]); 

  return (
    <div className="login">
      <div className="main-container">
        <div className="form-wrapper">
          <div className="form-content">
            {/* <!-- Login Form --> */}
            <form className="form login-form active" onSubmit={handleSubmit(handleForm)}>
              <h2>Welcome Back!</h2>
              <p>Login to your account to continue</p>

              <div className="input-group" style={{ marginBottom: "0px" }}>
                <input 
                  type="email" 
                  placeholder="Email" 
                  {...register('email', {
                    required: { value: true, message: 'Email is required' },
                    pattern: { value: /^\S+@\S+$/, message: 'Invalid email address' }
                  })}
                  onBlur={() => trigger('email')}
                />
                <span className="input-icon">📧</span>
              </div>
              {errors.email && <span className="text-danger">{errors.email.message}</span>}

              <div className="input-group" style={{ marginTop: "10px", marginBottom: "0px" }}>
                <input 
                  type="password" 
                  placeholder="Password" 
                  {...register('password', {
                    required: { value: true, message: 'Password is required' },
                    minLength: { value: 6, message: 'Password should be at least 6 characters' }
                  })}
                  onBlur={() => trigger('password')}
                />
                <span className="input-icon">🔒</span>
              </div>
              {errors.password && <span className="text-danger">{errors.password.message}</span>}

              <button type="submit" className="btn-main mt-3">Login</button>

              <p className="switch-text">
                Don’t have an account? <span className="toggle-form">Sign Up</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
