// src/components/Login.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import styled from "styled-components";

// ─────────────────────────── API Configuration ───────────────────────────
const API_BASE_URL = "http://localhost:8086";
const AUTH_ENDPOINT = `http://localhost:9091/api/v1/auth/authenticate`;

// ─────────────────────────── Styled Components ───────────────────────────
const LoginWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1rem;
`;

const LoginCard = styled.div`
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  padding: 2.5rem;
  width: 100%;
  max-width: 440px;
  animation: fadeInUp 0.5s ease-out;

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const Title = styled.h2`
  text-align: center;
  color: #2d3748;
  font-weight: 700;
  margin-bottom: 0.25rem;
  font-size: 1.75rem;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #718096;
  margin-bottom: 2rem;
  font-size: 0.95rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  position: relative;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  color: #4a5568;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  letter-spacing: 0.025em;
`;

const InputWrapper = styled.div`
  position: relative;
`;

const InputIcon = styled.span`
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #a0aec0;
  font-size: 1rem;
  pointer-events: none;
  transition: color 0.2s;

  ${({ $hasError }) => $hasError && `color: #e53e3e;`}
  ${({ $isFocused }) => $isFocused && `color: #667eea;`}
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 0.75rem 0.75rem 0.75rem 2.75rem;
  border: 2px solid ${({ $hasError }) => ($hasError ? "#fc8181" : "#e2e8f0")};
  border-radius: 10px;
  font-size: 1rem;
  color: #2d3748;
  background: ${({ $hasError }) => ($hasError ? "#fff5f5" : "#f7fafc")};
  transition: all 0.2s ease;
  outline: none;
  box-sizing: border-box;

  &:focus {
    border-color: ${({ $hasError }) => ($hasError ? "#e53e3e" : "#667eea")};
    background: #ffffff;
    box-shadow: 0 0 0 3px
      ${({ $hasError }) =>
    $hasError ? "rgba(229, 62, 62, 0.15)" : "rgba(102, 126, 234, 0.15)"};
  }

  &::placeholder {
    color: #cbd5e0;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const FieldError = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
  color: #e53e3e;
  font-size: 0.8rem;
  margin-top: 0.4rem;
  padding-left: 0.25rem;
  animation: shakeIn 0.3s ease;

  @keyframes shakeIn {
    0%,
    100% {
      transform: translateX(0);
    }
    25% {
      transform: translateX(-4px);
    }
    75% {
      transform: translateX(4px);
    }
  }
`;

const ServerError = styled.div`
  background: #fff5f5;
  border: 1px solid #fc8181;
  border-radius: 10px;
  padding: 0.85rem 1rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const ServerErrorText = styled.span`
  color: #c53030;
  font-size: 0.875rem;
  line-height: 1.4;
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 0.85rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 0.025em;
  position: relative;
  overflow: hidden;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const Spinner = styled.span`
  display: inline-block;
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  vertical-align: middle;
  margin-right: 0.5rem;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #a0aec0;
  cursor: pointer;
  font-size: 1rem;
  padding: 0.25rem;
  display: flex;
  align-items: center;
  transition: color 0.2s;

  &:hover {
    color: #667eea;
  }
`;

const LockIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

const usernameIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
    </svg>
);

const EyeIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const EyeOffIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
        <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
    </svg>
);

const ErrorIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "1px" }}>
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
);

// ─────────────────────────── API Function ───────────────────────────
const authenticateUser = async (credentials) => {
    const response = await axios.post(AUTH_ENDPOINT, credentials, {
        headers: {
            "Content-Type": "application/json",
        },
        withCredentials: true, // Required for HTTP-only cookie support
    });
    return response.data;
};

// ─────────────────────── Helper: Parse Server Error ─────────────────────
const parseServerError = (error) => {
    if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const data = error.response?.data;

        // Handle structured error response from Spring Boot
        if (data) {
            // Common Spring Boot error response fields
            if (data.message) return data.message;
            if (data.error) return data.error;
            if (data.detail) return data.detail;

            // Handle validation errors map (field -> message)
            if (typeof data === "object" && !Array.isArray(data)) {
                const messages = Object.values(data).filter(
                    (v) => typeof v === "string"
                );
                if (messages.length > 0) return messages.join(" | ");
            }

            if (typeof data === "string") return data;
        }

        // Fallback by HTTP status codes
        switch (status) {
            case 400:
                return "Invalid request. Please check your input and try again.";
            case 401:
                return "Invalid username or password. Please try again.";
            case 403:
                return "Access denied. Your account may be locked or disabled.";
            case 404:
                return "Authentication service not found. Please contact support.";
            case 429:
                return "Too many login attempts. Please try again later.";
            case 500:
                return "Internal server error. Please try again later.";
            case 503:
                return "Service temporarily unavailable. Please try again later.";
            default:
                return `Unexpected error occurred (status: ${status}). Please try again.`;
        }
    }

    // Network error (server unreachable)
    if (error.message === "Network Error") {
        return "Unable to connect to the server. Please check your internet connection and try again.";
    }

    return "An unexpected error occurred. Please try again.";
};

// ─────────────────────────── Component ───────────────────────────
const Login = ({ onLoginSuccess }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [usernameFocused, setusernameFocused] = useState(false);
    const [passwordFocused, setPasswordFocused] = useState(false);

    // React Hook Form setup
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        mode: "onTouched", // Validate on blur, then on every change
        defaultValues: {
            username: "",
            password: "",
        },
    });

    // React Query mutation for authentication
    const {
        mutate: login,
        isPending,
        isError,
        error: serverError,
    } = useMutation({
        mutationFn: authenticateUser,
        onSuccess: (data) => {
            // Store the entire response data in sessionStorage
            sessionStorage.setItem("authData", JSON.stringify(data));

            // Also store individual tokens for convenience
            if (data.access_token || data.accessToken) {
                sessionStorage.setItem(
                    "accessToken",
                    data.access_token || data.accessToken
                );
            }
            if (data.refresh_token || data.refreshToken) {
                sessionStorage.setItem(
                    "refreshToken",
                    data.refresh_token || data.refreshToken
                );
            }

            // Callback for parent component (e.g., redirect to dashboard)
            if (onLoginSuccess) {
                onLoginSuccess(data);
            }
        },
        // Errors are automatically captured by React Query — no onError needed
        // since we display serverError from the mutation state
    });

    // Form submission handler
    const onSubmit = (formData) => {
        login({
            username: formData.username.trim(),
            password: formData.password,
        });
    };

    return (
        <LoginWrapper>
            <LoginCard>
                {/* ── Header ── */}
                <Title>Welcome Back</Title>
                <Subtitle>Sign in to your account to continue</Subtitle>

                {/* ── Server Error Alert ── */}
                {isError && (
                    <ServerError role="alert">
                        <ErrorIcon />
                        <ServerErrorText>{parseServerError(serverError)}</ServerErrorText>
                    </ServerError>
                )}

                {/* ── Login Form ── */}
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    {/* ── username Field ── */}
                    <FormGroup>
                        <Label htmlFor="username">username Address</Label>
                        <InputWrapper>
                            <InputIcon
                                $hasError={!!errors.username}
                                $isFocused={usernameFocused}
                            >
                                <usernameIcon />
                            </InputIcon>
                            <StyledInput
                                id="username"
                                type="username"
                                placeholder="you@example.com"
                                autoComplete="username"
                                disabled={isPending}
                                $hasError={!!errors.username}
                                {...register("username", {
                                    required: "username address is required.",
                                    maxLength: {
                                        value: 255,
                                        message: "username must not exceed 255 characters.",
                                    },
                                })}
                                onFocus={() => setusernameFocused(true)}
                                onBlur={(e) => {
                                    setusernameFocused(false);
                                    // Trigger RHF onBlur for validation
                                    register("username").onBlur(e);
                                }}
                                aria-invalid={errors.username ? "true" : "false"}
                                aria-describedby={errors.username ? "username-error" : undefined}
                            />
                        </InputWrapper>
                        {errors.username && (
                            <FieldError id="username-error" role="alert">
                                ⚠ {errors.username.message}
                            </FieldError>
                        )}
                    </FormGroup>

                    {/* ── Password Field ── */}
                    <FormGroup>
                        <Label htmlFor="password">Password</Label>
                        <InputWrapper>
                            <InputIcon
                                $hasError={!!errors.password}
                                $isFocused={passwordFocused}
                            >
                                <LockIcon />
                            </InputIcon>
                            <StyledInput
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                disabled={isPending}
                                $hasError={!!errors.password}
                                {...register("password", {
                                    required: "Password is required.",
                                    minLength: {
                                        value: 6,
                                        message: "Password must be at least 6 characters.",
                                    },
                                    maxLength: {
                                        value: 128,
                                        message: "Password must not exceed 128 characters.",
                                    },
                                })}
                                onFocus={() => setPasswordFocused(true)}
                                onBlur={(e) => {
                                    setPasswordFocused(false);
                                    register("password").onBlur(e);
                                }}
                                aria-invalid={errors.password ? "true" : "false"}
                                aria-describedby={
                                    errors.password ? "password-error" : undefined
                                }
                            />
                            <PasswordToggle
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                tabIndex={-1}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                            </PasswordToggle>
                        </InputWrapper>
                        {errors.password && (
                            <FieldError id="password-error" role="alert">
                                ⚠ {errors.password.message}
                            </FieldError>
                        )}
                    </FormGroup>

                    {/* ── Submit Button ── */}
                    <SubmitButton type="submit" disabled={isPending}>
                        {isPending ? (
                            <>
                                <Spinner /> Signing in...
                            </>
                        ) : (
                            "Sign In"
                        )}
                    </SubmitButton>
                </form>
            </LoginCard>
        </LoginWrapper>
    );
};

export default Login;
