import React, { useState, useEffect } from "react";
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import "./login.css";
import axios from "axios";

const AuthOTPLogin = () => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [otpSentMessage, setOtpSentMessage] = useState("");
  const [otpError, setOtpError] = useState("");
  const [showOtpField, setShowOtpField] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [success, setSuccess] = useState(false);
  const [verified, setVerified] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    if (showOtpField && timeLeft > 0) {
      const timerId = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
      return () => clearInterval(timerId);
    }
  }, [showOtpField, timeLeft]);

  const handlePhoneChange = (e) => {
    const { value } = e.target;
    const sanitizedValue = value.replace(/[^0-9]/g, "").slice(0, 10);
    setMobileNumber(sanitizedValue);
    setError("");
  };

  const sendOtp = async () => {
    if (mobileNumber.length !== 10) {
      setError("Please enter a valid mobile number");
      return;
    }
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}/api/v1/send/mobile/otp`,
        { mobile_number: mobileNumber }
      );
      if (data.status === true) {
        setOtpSentMessage("OTP is sent.");
        setSuccess(true);
        setError("");
        setShowOtpField(true);
        setTimeLeft(30);
      } else {
        setError("Mobile No. is not registered with us!");
        setSuccess(false);
      }
    } catch (err) {
      setError("Failed to send OTP.");
      setSuccess(false);
    }
  };

  const handleOtpChange = (e) => {
    const { value } = e.target;
    const sanitizedValue = value.replace(/[^0-9]/g, "").slice(0, 6);
    setOtp(sanitizedValue);
    setOtpError("");
  };

  const verifyOtp = async () => {
    if (otp.length !== 6) {
      setOtpError("Invalid OTP!");
      return;
    }
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_APP_BASE_API}api/v1/verify/mobile/otp`,
        { requestId: mobileNumber, otp: otp }
      );
      console.log("data ", data.token)
      if (data.status === true) {
        setVerified(true);
        // ✅ Store token in localStorage
        if (data.token) {
          localStorage.setItem("token", data.token);
        }
        navigate('/');
      } else {
        setOtpError("Wrong OTP");
        setVerified(false);
      }
    } catch (err) {
      setOtpError("Login failed.");
      setVerified(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!showOtpField) {
      sendOtp();
    } else {
      verifyOtp();
    }
  };

  return (
    <section className="login-section">
      <div className="klogin" style={{ background: "#fff" }}>
        <div className="row" style={{ zIndex: 1 }}>
          <div className="col-lg-6 di-none">
            <img
              className="w-100"
              src="https://b2b.truxcargo.com/assets/images/login.png"
              alt="Login visual"
            />
          </div>
          <div className="col-lg-6">
            <div className="login_form">
              <div className="brand-logo text-center">
                <a href="https://truxcargo.com/">
                  <img
                    className="logo-title w-50 mb-4"
                    src="https://b2b.truxcargo.com/assets/images/truxcargo.gif"
                    alt="Trux Cargo Logo"
                  />
                </a>
              </div>
              <h2 className="main-heading">Sign In</h2>
              <div className="form-group">
                <h6>Hello! let's get started</h6>
              </div>
              <form onSubmit={handleSubmit} autoComplete="off">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="form-group mb-4">
                      <i className="fa fa-phone"></i>
                      <input
                        type="text"
                        name="mobileNumber"
                        id="mobileNumber"
                        className="form-control login-input"
                        placeholder="Enter Your Mobile No."
                        value={mobileNumber}
                        onChange={handlePhoneChange}
                        maxLength="10"
                        readOnly={showOtpField}
                      />
                      <span
                        className={success ? "text-success" : "text-danger"}
                        id="error"
                      >
                        {error || otpSentMessage}
                      </span>
                    </div>
                  </div>
                  {showOtpField && (
                    <div className="col-lg-12">
                      <div className="form-group">
                        <i className="fa fa-key"></i>
                        <input
                          type="text"
                          className="form-control login-input"
                          placeholder="OTP"
                          name="otp"
                          id="otp"
                          value={otp}
                          onChange={handleOtpChange}
                          maxLength="6"
                        />
                        <span className="alert-danger" id="oerror">
                          {otpError}
                        </span>
                        <div
                          id="timerDisplay"
                          style={{
                            float: "right",
                            marginTop: "6px",
                            cursor: "pointer",
                            color: "#8888fb",
                          }}
                        >
                          {timeLeft > 0 ? (
                            `Resend in ${timeLeft}s`
                          ) : (
                            <span onClick={sendOtp}>Resend OTP</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="col-lg-12 mt-1 mb-3 mt-4">
                    <button
                      type="submit"
                      className="btn btn-primary btn-login lh-lg w-100"
                    >
                      {showOtpField ? "Verify OTP" : "Login With OTP"}
                    </button>
                    <h6 className="text-center mt-2">or</h6>
                  </div>
                </div>
              </form>
              <div className="mb-2">
                <div className="row">
                  <div className="text-center col-lg-6">
                    <a
                      href="/login"
                      className="btn btn-outline-primary w-100"
                    >
                      <i className="ti-facebook"></i> Login With UserID
                    </a>
                  </div>
                  <div className="text-center col-lg-6">
                    <a href="#">
                      <button
                        type="button"
                        className="btn btn-outline-light btn-google w-100"
                      >
                        <img
                          className="gimg"
                          src="https://b2b.truxcargo.com/assets/images/google.png"
                          alt="Google icon"
                        />
                        Sign in with Google
                      </button>
                    </a>
                  </div>
                </div>
              </div>
              <hr />
              <div className="text-center row">
                <div className="col-lg-12">
                  Don't have an account?{" "}
                  <a href="/register" style={{ color: "#7939CC" }}>
                    <b>Register Now</b>
                  </a>
                </div>
              </div>
              {success && (
                <div style={{ marginTop: "10px", color: "green" }}>
                  ✅ OTP sent successfully
                </div>
              )}
              {verified && (
                <div style={{ marginTop: "10px", color: "green" }}>
                  ✅ OTP verified successfully
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthOTPLogin;
