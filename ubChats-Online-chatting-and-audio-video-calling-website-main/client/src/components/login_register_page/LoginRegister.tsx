// @ts-nocheck
import "./LoginRegister_new.css";
import { Link } from "react-router-dom";
import { useForm, SubmitHandler } from "react-hook-form";
import auth from "../../firebase/firebaseConfig";
import {
  useAuthSignInWithEmailAndPassword,
  useAuthCreateUserWithEmailAndPassword,
  useAuthUpdateProfile,
} from "@react-query-firebase/auth";
import axios from "axios";
import { useQueryClient } from "react-query";

type SignUpInputs = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type SignInInputs = {
  email: string;
  password: string;
};

export default function LoginRegister() {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignUpInputs>();
  const {
    register: registerIn,
    handleSubmit: handleSubmitIn,
    formState: { errors: errorsIn },
  } = useForm<SignInInputs>();
  
  const singInMutation = useAuthSignInWithEmailAndPassword(auth!, {
    onError(error) {
      console.log(error);
    },
  });
  const signUpMutation = useAuthCreateUserWithEmailAndPassword(auth!, {
    onError(error) {
      console.log(error);
    },
  });
  const profileUpdateMutation = useAuthUpdateProfile();

  const handleSignUp: SubmitHandler<SignUpInputs> = async (data) => {
    await signUpMutation.mutateAsync(data);
    await profileUpdateMutation.mutateAsync({
      user: auth.currentUser!,
      displayName: data.fullName,
    });
    if (auth.currentUser!.email !== "mushfiq.admin@admin.com") {
      await axios.post(
        `${import.meta.env.PROD ? "/" : "http://127.0.0.1:3000/"}api/inboxes/inbox`,
        {
          sender: auth.currentUser!.email,
          receiver: "mushfiq.admin@admin.com",
        }
      );
      queryClient.invalidateQueries({
        queryKey: ["api", "inbox_list_with_overview", auth.currentUser!.email],
      });
    }
  };

  const handleSignIn: SubmitHandler<SignInInputs> = (data) => {
    singInMutation.mutate(data);
  };

  return (
    <div className="login-register-page">
      <div className="login-register-container">
        {/* Back to Home */}
        <Link to="/" className="back-home">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>

        {/* Header */}
        <div className="login-register-header">
          <Link to="/" className="login-register-logo">
            <div className="login-register-logo-icon">
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div className="login-register-logo-text">
              <span className="login-register-logo-title">Stream</span>
              <span className="login-register-logo-subtitle">Chat</span>
            </div>
          </Link>
        </div>

        {/* Form Grid */}
        <div className="login-register-grid">
          {/* Sign In Card */}
          <div className="login-card">
            <h2 className="login-card-title">Sign In</h2>
            
            <form onSubmit={handleSubmitIn(handleSignIn)}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 6l-10 7L2 6" />
                    </svg>
                  </span>
                  <input
                    className={`form-control ${errorsIn?.email ? 'is-invalid' : ''}`}
                    type="email"
                    placeholder="Enter your email"
                    {...registerIn("email", {
                      required: "Please enter your email!",
                      validate: {
                        matchPattern: (v) =>
                          /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(v) || 
                          "Email address must be a valid address!",
                      },
                    })}
                  />
                </div>
                <div className={`invalid-feedback ${errorsIn?.email ? 'd-block' : ''}`}>
                  {errorsIn.email?.message}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <input
                    className={`form-control ${errorsIn?.password ? 'is-invalid' : ''}`}
                    type="password"
                    placeholder="Enter your password"
                    {...registerIn("password", {
                      required: "Please enter your password!",
                    })}
                  />
                </div>
                <div className={`invalid-feedback ${errorsIn?.password ? 'd-block' : ''}`}>
                  {errorsIn.password?.message}
                </div>
              </div>

              <div className="form-actions">
                <label className="form-checkbox-group">
                  <input type="checkbox" className="form-checkbox" defaultChecked />
                  <span className="form-checkbox-label">Remember me</span>
                </label>
                <a href="#" className="form-link">Forgot password?</a>
              </div>

              <div className="form-divider"></div>

              <button className="btn btn-primary btn-full" type="submit">
                Sign In
              </button>
            </form>
          </div>

          {/* Sign Up Card */}
          <div className="register-card">
            <h2 className="register-card-title">Create Account</h2>
            <p className="register-card-subtitle">
              Registration takes less than a minute but gives you full control over your orders.
            </p>
            
            <form onSubmit={handleSubmit(handleSignUp)}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    className={`form-control ${errors?.fullName ? 'is-invalid' : ''}`}
                    type="text"
                    placeholder="Enter your full name"
                    {...register("fullName", { required: "Please enter your full name!" })}
                  />
                  <div className={`invalid-feedback ${errors?.fullName ? 'd-block' : ''}`}>
                    {errors.fullName?.message}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    className={`form-control ${errors?.email ? 'is-invalid' : ''}`}
                    type="email"
                    placeholder="Enter your email"
                    {...register("email", {
                      required: "Please enter your email!",
                      validate: {
                        matchPattern: (v) =>
                          /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(v) || 
                          "Email address must be a valid address!",
                      },
                    })}
                  />
                  <div className={`invalid-feedback ${errors?.email ? 'd-block' : ''}`}>
                    {errors.email?.message}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input
                    className={`form-control ${errors?.password ? 'is-invalid' : ''}`}
                    type="password"
                    placeholder="Create a password"
                    {...register("password", { required: "Please enter password!" })}
                  />
                  <div className={`invalid-feedback ${errors?.password ? 'd-block' : ''}`}>
                    {errors.password?.message}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Confirm Password</label>
                  <input
                    className={`form-control ${errors?.confirmPassword ? 'is-invalid' : ''}`}
                    type="password"
                    placeholder="Confirm password"
                    {...register("confirmPassword", {
                      required: "Please enter confirm password!",
                      validate: (val) => {
                        if (watch("password") !== val) {
                          return "Passwords do not match!";
                        }
                      },
                    })}
                  />
                  <div className={`invalid-feedback ${errors?.confirmPassword ? 'd-block' : ''}`}>
                    {errors?.confirmPassword?.message}
                  </div>
                </div>
              </div>

              <div className="form-divider"></div>

              <button className="btn btn-primary btn-full" type="submit">
                Create Account
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
