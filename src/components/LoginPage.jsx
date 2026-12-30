import { useState, useRef } from "react";

const COUNTRY_CODES = [
  { code: "+91", label: "IN +91", digits: 10 },
  { code: "+1", label: "US +1", digits: 10 },
  { code: "+44", label: "UK +44", digits: 10 },
  { code: "+971", label: "AE +971", digits: 9 },
];

const USERS_STORAGE_KEY = "celeste_registered_users";

function getRegisteredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRegisteredUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    return true;
  } catch {
    return false;
  }
}

export default function LoginPage({
  user,
  authNotice = "",
  onClearAuthNotice,
  onLoginSuccess,
  onLogout,
  onNavigateHome,
  onNavigateShop,
  onNavigateWishlist,
}) {
  const [mode, setMode] = useState("login"); // "login" | "signup" | "forgot"
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [banner, setBanner] = useState(null);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const formTopRef = useRef(null);

  // ---------------- SIGNUP STATE ----------------
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    countryCode: "+91",
    mobile: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });
  const [signupErrors, setSignupErrors] = useState({});
  const [showSignupPass, setShowSignupPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  // ---------------- LOGIN STATE ----------------
  const [loginData, setLoginData] = useState({
    identifier: "",
    password: "",
  });
  const [loginErrors, setLoginErrors] = useState({});
  const [showLoginPass, setShowLoginPass] = useState(false);

  // ---------------- FORGOT PASSWORD STATE ----------------
  const [forgotStep, setForgotStep] = useState(1);
  const [forgotEmail, setForgotEmail] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showNewPass, setShowNewPass] = useState(false);
  const [forgotError, setForgotError] = useState("");

  const selectedCountry =
    COUNTRY_CODES.find((c) => c.code === signupData.countryCode) ||
    COUNTRY_CODES[0];

  const isValidEmailFormat = (val) => {
    if (!val || /\s/.test(val)) return false;
    return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(val);
  };

  // ---------------- PASSWORD RULES & STRENGTH ----------------
  const passwordChecks = {
    length:
      signupData.password.length >= 8 && signupData.password.length <= 20,
    upper: /[A-Z]/.test(signupData.password),
    lower: /[a-z]/.test(signupData.password),
    number: /[0-9]/.test(signupData.password),
    special: /[!@#$%^&*(),.?":{}|<>_\-\\[\]/+=~`]/.test(signupData.password),
  };

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: "", color: "bg-[#EAE5DF]", textColor: "" };
    const passedCount = Object.values(passwordChecks).filter(Boolean).length;

    if (passedCount <= 2) {
      return {
        score: 1,
        label: "Weak",
        color: "bg-rose-500",
        textColor: "text-rose-600",
      };
    }
    if (passedCount <= 4) {
      return {
        score: 2,
        label: "Medium",
        color: "bg-amber-500",
        textColor: "text-amber-600",
      };
    }
    return {
      score: 3,
      label: "Strong",
      color: "bg-emerald-600",
      textColor: "text-emerald-700",
    };
  };

  const passwordStrength = getPasswordStrength(signupData.password);

  // ---------------- LIVE FIELD VALIDATORS ----------------
  const validateNameField = (rawVal) => {
    const trimmed = rawVal.trim().replace(/\s+/g, " ");
    if (!trimmed) return "Full name is required.";
    if (!/^[A-Za-z\s]+$/.test(trimmed)) return "Enter valid name.";
    if (trimmed.length < 3 || trimmed.length > 50) {
      return "Enter valid name (3 to 50 characters).";
    }
    return "";
  };

  const validateEmailField = (rawVal, checkDuplicate = true) => {
    const trimmed = rawVal.trim().toLowerCase();
    if (!trimmed) return "Email address is required.";
    if (/\s/.test(trimmed)) return "Enter valid email address (no spaces).";
    if (!trimmed.includes("@") || !isValidEmailFormat(trimmed)) {
      return "Enter valid email address.";
    }
    if (checkDuplicate) {
      const existingUsers = getRegisteredUsers();
      if (existingUsers.some((u) => u.email.toLowerCase() === trimmed)) {
        return "This email address is already registered.";
      }
    }
    return "";
  };

  const validateMobileField = (rawVal, countryObj, checkDuplicate = true) => {
    const cleaned = rawVal.replace(/\s+/g, "");
    const reqDigits = countryObj.digits;
    if (!cleaned) return "Mobile number is required.";
    if (!/^\d+$/.test(cleaned)) return "Enter valid numeric mobile number.";
    if (cleaned.length !== reqDigits) {
      return `Enter valid ${reqDigits}-digit mobile number for ${countryObj.code}.`;
    }
    if (checkDuplicate) {
      const existingUsers = getRegisteredUsers();
      if (
        existingUsers.some(
          (u) => u.countryCode === countryObj.code && u.mobile === cleaned
        )
      ) {
        return "This mobile number is already registered.";
      }
    }
    return "";
  };

  const validateStrongPassword = (pwd) => {
    if (!pwd) return "Password is required.";
    if (pwd.length < 8) return "Password must be at least 8 characters.";
    if (pwd.length > 20) return "Password must not exceed 20 characters.";
    if (!/[A-Z]/.test(pwd)) return "Include at least one uppercase letter.";
    if (!/[a-z]/.test(pwd)) return "Include at least one lowercase letter.";
    if (!/[0-9]/.test(pwd)) return "Include at least one number.";
    if (!/[!@#$%^&*(),.?":{}|<>_\-\\[\]/+=~`]/.test(pwd)) {
      return "Include at least one special character.";
    }
    return "";
  };

  const validateConfirmPasswordField = (confirmVal, passwordVal) => {
    if (!confirmVal) return "Confirm password is required.";
    if (confirmVal !== passwordVal) return "Passwords do not match.";
    return "";
  };

  // ---------------- SIGNUP SUBMIT ----------------
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const errors = {
      fullName: validateNameField(signupData.fullName),
      email: validateEmailField(signupData.email, true),
      mobile: validateMobileField(signupData.mobile, selectedCountry, true),
      password: validateStrongPassword(signupData.password),
      confirmPassword: validateConfirmPasswordField(
        signupData.confirmPassword,
        signupData.password
      ),
      acceptTerms: signupData.acceptTerms
        ? ""
        : "You must agree to the Terms and Conditions to sign up.",
    };

    const filteredErrors = Object.fromEntries(
      Object.entries(errors).filter(([, msg]) => Boolean(msg))
    );
    setSignupErrors(filteredErrors);

    if (Object.keys(filteredErrors).length > 0) {
      const firstErrorMsg = Object.values(filteredErrors)[0];
      setBanner({
        type: "error",
        text: `Please fix the highlighted fields: ${firstErrorMsg}`,
      });
      formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    setBanner(null);
    setIsSubmitting(true);

    const cleanedName = signupData.fullName.trim().replace(/\s+/g, " ");
    const cleanedEmail = signupData.email.trim().toLowerCase();
    const cleanedMobile = signupData.mobile.replace(/\s+/g, "");

    const existingUsers = getRegisteredUsers();
    const newUser = {
      id: Date.now().toString(),
      name: cleanedName,
      email: cleanedEmail,
      countryCode: signupData.countryCode,
      mobile: cleanedMobile,
      password: signupData.password,
      memberSince: "December 2026",
    };

    const saved = saveRegisteredUsers([...existingUsers, newUser]);
    if (!saved) {
      setIsSubmitting(false);
      setBanner({
        type: "error",
        text: "Unable to save account in browser storage. Please disable Private/Incognito mode and try again.",
      });
      return;
    }

    setIsSubmitting(false);
    setSignupData({
      fullName: "",
      email: "",
      countryCode: "+91",
      mobile: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    });
    setSignupErrors({});
    setLoginData({ identifier: cleanedEmail, password: "" });
    setMode("login");
    setBanner({
      type: "success",
      text: "Account created successfully! Please sign in below to continue.",
    });
    formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // ---------------- LOGIN VALIDATION & SUBMIT ----------------
  const validateLoginIdentifier = (rawVal) => {
    const rawId = rawVal.trim();
    if (!rawId) return "Email address or mobile number is required.";
    if (rawId.includes("@") || /[A-Za-z]/.test(rawId)) {
      if (!isValidEmailFormat(rawId.toLowerCase())) {
        return "Enter valid email address.";
      }
    } else {
      const digitsOnly = rawId.replace(/\s+/g, "");
      if (!/^\d{10}$/.test(digitsOnly)) {
        return "Enter valid 10-digit mobile number.";
      }
    }
    return "";
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setBanner(null);

    const errors = {};
    const idError = validateLoginIdentifier(loginData.identifier);
    if (idError) errors.identifier = idError;
    if (!loginData.password) errors.password = "Password is required.";

    setLoginErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);

    const existingUsers = getRegisteredUsers();
    const rawId = loginData.identifier.trim();
    const isEmail = rawId.includes("@");

    const matchedUser = existingUsers.find((u) =>
      isEmail
        ? u.email.toLowerCase() === rawId.toLowerCase()
        : u.mobile === rawId.replace(/\s+/g, "")
    );

    if (!matchedUser) {
      setIsSubmitting(false);
      setBanner({
        type: "error",
        text: "No account found with this email or mobile number. Please create an account first.",
      });
      return;
    }

    if (matchedUser.password !== loginData.password) {
      setIsSubmitting(false);
      setLoginErrors({ password: "Incorrect password. Please try again." });
      return;
    }

    setIsSubmitting(false);
    onClearAuthNotice?.();
    onLoginSuccess?.({
      id: matchedUser.id,
      name: matchedUser.name,
      email: matchedUser.email,
      mobile: `${matchedUser.countryCode} ${matchedUser.mobile}`,
      memberSince: matchedUser.memberSince,
    });
    onNavigateHome?.();
  };

  // ---------------- FORGOT PASSWORD FLOW ----------------
  const handleSendResetOtp = (e) => {
    e.preventDefault();
    setForgotError("");
    const cleaned = forgotEmail.trim().toLowerCase();

    if (!cleaned) {
      setForgotError("Please enter your registered email address.");
      return;
    }
    if (!isValidEmailFormat(cleaned)) {
      setForgotError("Enter valid email address.");
      return;
    }

    const users = getRegisteredUsers();
    const exists = users.some((u) => u.email.toLowerCase() === cleaned);
    if (!exists) {
      setForgotError("This email address is not registered with CELESTE.");
      return;
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setForgotStep(2);
    setBanner({
      type: "success",
      text: `Verification code sent to ${cleaned}. (Test OTP: ${code})`,
    });
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setForgotError("");
    if (enteredOtp.trim() !== generatedOtp) {
      setForgotError("Invalid verification code. Please check and try again.");
      return;
    }
    setForgotStep(3);
    setBanner(null);
  };

  const handleResetPasswordSubmit = (e) => {
    e.preventDefault();
    setForgotError("");
    const pwdErr = validateStrongPassword(newPassword);
    if (pwdErr) {
      setForgotError(pwdErr);
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setForgotError("Passwords do not match.");
      return;
    }

    const users = getRegisteredUsers();
    const updatedUsers = users.map((u) =>
      u.email.toLowerCase() === forgotEmail.trim().toLowerCase()
        ? { ...u, password: newPassword }
        : u
    );
    saveRegisteredUsers(updatedUsers);

    setForgotStep(1);
    setForgotEmail("");
    setEnteredOtp("");
    setNewPassword("");
    setConfirmNewPassword("");
    setMode("login");
    setBanner({
      type: "success",
      text: "Password updated successfully. You may now sign in with your new password.",
    });
  };

  // ---------------- LOGGED-IN ACCOUNT VIEW ----------------
  if (user) {
    return (
      <div className="w-full max-w-full overflow-x-hidden bg-[#FAF8F5] py-6 sm:py-12 md:py-16 px-3.5 sm:px-6">
        <div className="max-w-2xl mx-auto bg-white border border-[#EAE5DF] p-5 sm:p-8 md:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EAE5DF]">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#B8934A] font-medium mb-1">
                CELESTE Circle Member
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl text-[#262523] break-words">
                Welcome back, {user.name}
              </h1>
              <p className="text-xs text-[#7A746B] mt-1 break-all">
                {user.email} {user.mobile ? `• ${user.mobile}` : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="w-full sm:w-auto border border-[#262523] text-[#262523] text-[10px] uppercase tracking-widest px-5 py-3 sm:py-2.5 hover:bg-[#262523] hover:text-white transition cursor-pointer shrink-0"
            >
              Sign Out
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 py-6 border-b border-[#EAE5DF]">
            <div className="bg-[#FAF8F5] border border-[#EAE5DF] p-4">
              <span className="block text-[10px] uppercase tracking-widest text-[#7A746B] mb-1">
                Membership Status
              </span>
              <p className="font-serif text-base text-[#262523]">
                Complimentary Shipping Tier
              </p>
              <p className="text-[11px] text-[#7A746B] mt-0.5">
                Member since {user.memberSince || "December 2026"}
              </p>
            </div>

            <div className="bg-[#FAF8F5] border border-[#EAE5DF] p-4">
              <span className="block text-[10px] uppercase tracking-widest text-[#7A746B] mb-1">
                Saved Rituals
              </span>
              <p className="font-serif text-base text-[#262523]">
                Personal Wishlist Synced
              </p>
              <button
                type="button"
                onClick={onNavigateWishlist}
                className="text-[11px] uppercase tracking-widest text-[#B8934A] hover:underline mt-1.5 inline-block cursor-pointer"
              >
                Open Wishlist →
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onNavigateShop}
              className="flex-1 bg-[#262523] text-white text-[11px] uppercase tracking-widest py-3.5 hover:bg-[#3D3B38] transition cursor-pointer"
            >
              Continue Shopping
            </button>
            <button
              type="button"
              onClick={onNavigateHome}
              className="flex-1 border border-[#EAE5DF] text-[#262523] text-[11px] uppercase tracking-widest py-3.5 hover:border-[#262523] transition cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={formTopRef}
      className="w-full max-w-full overflow-x-hidden bg-[#FAF8F5] py-5 sm:py-10 md:py-14 px-3.5 sm:px-6"
    >
      <div className="max-w-5xl w-full mx-auto bg-white border border-[#EAE5DF] grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-xs">
        {/* Desktop Left Editorial Panel (hidden below lg) */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-[#262523] text-[#FAF8F5] p-10 relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=80"
            alt="CELESTE Botanical Skincare Ritual"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#B8934A] font-medium mb-2">
              CELESTE Circle
            </p>
            <h2 className="font-serif text-3xl leading-snug">
              Beauty Beyond the Ordinary
            </h2>
          </div>

          <div className="relative z-10 space-y-3 border-t border-white/15 pt-6">
            <p className="text-xs text-[#D6D2CC] leading-relaxed">
              Create an account to save your favorite botanical formulations, sync your wishlist across devices, and enjoy seamless checkout.
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#B8934A]">
              Clean • Consciously Crafted • Cruelty-Free
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-4 sm:p-8 md:p-10 flex flex-col justify-center min-w-0">
          <button
            type="button"
            onClick={onNavigateHome}
            className="self-start text-[10px] uppercase tracking-widest text-[#7A746B] hover:text-[#262523] mb-4 transition cursor-pointer"
          >
            ← Back to Store
          </button>

          {/* Tabs */}
          {mode !== "forgot" && (
            <div className="flex border-b border-[#EAE5DF] mb-5">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setBanner(null);
                  setLoginErrors({});
                }}
                className={`flex-1 py-2.5 text-[11px] sm:text-xs uppercase tracking-widest transition cursor-pointer ${
                  mode === "login"
                    ? "text-[#262523] font-semibold border-b-2 border-[#262523]"
                    : "text-[#9A948C] hover:text-[#262523]"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setBanner(null);
                  setSignupErrors({});
                }}
                className={`flex-1 py-2.5 text-[11px] sm:text-xs uppercase tracking-widest transition cursor-pointer ${
                  mode === "signup"
                    ? "text-[#262523] font-semibold border-b-2 border-[#262523]"
                    : "text-[#9A948C] hover:text-[#262523]"
                }`}
              >
                Create Account
              </button>
            </div>
          )}

          {/* Auth Redirect Notice (when guest clicks Add to Bag or Wishlist) */}
          {authNotice && !banner && (
            <div
              role="status"
              className="mb-4 px-3 py-2.5 text-xs leading-relaxed border bg-[#FAF6EE] border-[#E5D3B3] text-[#6E5322]"
            >
              {authNotice}
            </div>
          )}

          {/* Status Banner */}
          {banner && (
            <div
              role="alert"
              className={`mb-4 px-3 py-2 text-xs leading-relaxed border break-words ${
                banner.type === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-rose-50 border-rose-200 text-rose-700"
              }`}
            >
              {banner.text}
            </div>
          )}

          {/* ==================== LOGIN FORM ==================== */}
          {mode === "login" && (
            <>
              <div className="mb-5">
                <h1 className="font-serif text-2xl sm:text-3xl text-[#262523] mb-1">
                  Welcome Back
                </h1>
                <p className="text-xs text-[#7A746B] leading-relaxed">
                  Sign in with your registered email address or 10-digit mobile number.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="login-identifier"
                    className="block text-[10px] uppercase tracking-widest text-[#262523] font-medium mb-1"
                  >
                    Email Address or Mobile Number{" "}
                    <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="login-identifier"
                    type="text"
                    value={loginData.identifier}
                    onChange={(e) => {
                      const val = e.target.value;
                      setLoginData((p) => ({ ...p, identifier: val }));
                      setLoginErrors((p) => ({
                        ...p,
                        identifier: validateLoginIdentifier(val),
                      }));
                      setBanner(null);
                    }}
                    placeholder="you@example.com or 9876543210"
                    className={`w-full min-w-0 bg-[#FAF8F5] border px-3 py-2.5 text-sm sm:text-xs text-[#262523] placeholder-[#9A948C] focus:outline-none ${
                      loginErrors.identifier
                        ? "border-rose-500"
                        : "border-[#EAE5DF] focus:border-[#262523]"
                    }`}
                  />
                  {loginErrors.identifier && (
                    <p className="text-[11px] text-rose-600 mt-1">
                      {loginErrors.identifier}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <label
                      htmlFor="login-password"
                      className="block text-[10px] uppercase tracking-widest text-[#262523] font-medium"
                    >
                      Password <span className="text-rose-600">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("forgot");
                        setForgotStep(1);
                        setForgotError("");
                        setBanner(null);
                      }}
                      className="text-[11px] sm:text-[10px] text-[#7A746B] hover:text-[#262523] underline transition cursor-pointer shrink-0"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showLoginPass ? "text" : "password"}
                      value={loginData.password}
                      onChange={(e) => {
                        const val = e.target.value;
                        setLoginData((p) => ({ ...p, password: val }));
                        setLoginErrors((p) => ({
                          ...p,
                          password: val ? "" : "Password is required.",
                        }));
                        setBanner(null);
                      }}
                      placeholder="••••••••"
                      className={`w-full min-w-0 bg-[#FAF8F5] border pl-3 pr-14 py-2.5 text-sm sm:text-xs text-[#262523] placeholder-[#9A948C] focus:outline-none ${
                        loginErrors.password
                          ? "border-rose-500"
                          : "border-[#EAE5DF] focus:border-[#262523]"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPass((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 py-1 px-1 text-[10px] uppercase tracking-wider text-[#7A746B] hover:text-[#262523] cursor-pointer"
                    >
                      {showLoginPass ? "Hide" : "Show"}
                    </button>
                  </div>
                  {loginErrors.password && (
                    <p className="text-[11px] text-rose-600 mt-1">
                      {loginErrors.password}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#262523] text-white text-[11px] uppercase tracking-widest py-3.5 hover:bg-[#3D3B38] disabled:opacity-50 transition cursor-pointer mt-2"
                >
                  {isSubmitting ? "Signing In..." : "Sign In"}
                </button>
              </form>

              <p className="text-xs sm:text-[11px] text-[#7A746B] text-center mt-5">
                Don&apos;t have an account yet?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setBanner(null);
                  }}
                  className="text-[#262523] font-medium underline hover:text-[#B8934A] transition cursor-pointer"
                >
                  Create an Account
                </button>
              </p>
            </>
          )}

          {/* ==================== SIGNUP FORM ==================== */}
          {mode === "signup" && (
            <>
              <div className="mb-4">
                <h1 className="font-serif text-2xl sm:text-3xl text-[#262523] mb-1">
                  Create Account
                </h1>
                <p className="text-xs text-[#7A746B] leading-relaxed">
                  Register to unlock your personal CELESTE wishlist and order history.
                </p>
              </div>

              <form onSubmit={handleSignupSubmit} noValidate className="space-y-3">
                {/* A. Full Name */}
                <div>
                  <label
                    htmlFor="signup-name"
                    className="block text-[10px] uppercase tracking-widest text-[#262523] font-medium mb-1"
                  >
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    value={signupData.fullName}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSignupData((p) => ({ ...p, fullName: val }));
                      setSignupErrors((p) => ({
                        ...p,
                        fullName: validateNameField(val),
                      }));
                    }}
                    onBlur={() => {
                      const trimmed = signupData.fullName
                        .trim()
                        .replace(/\s+/g, " ");
                      setSignupData((p) => ({ ...p, fullName: trimmed }));
                      setSignupErrors((p) => ({
                        ...p,
                        fullName: validateNameField(trimmed),
                      }));
                    }}
                    placeholder="Aarohi Mehta"
                    className={`w-full min-w-0 bg-[#FAF8F5] border px-3 py-2.5 text-sm sm:text-xs text-[#262523] placeholder-[#9A948C] focus:outline-none ${
                      signupErrors.fullName
                        ? "border-rose-500"
                        : "border-[#EAE5DF] focus:border-[#262523]"
                    }`}
                  />
                  {signupErrors.fullName && (
                    <p className="text-[11px] text-rose-600 mt-1">
                      {signupErrors.fullName}
                    </p>
                  )}
                </div>

                {/* B. Email Address */}
                <div>
                  <label
                    htmlFor="signup-email"
                    className="block text-[10px] uppercase tracking-widest text-[#262523] font-medium mb-1"
                  >
                    Email Address <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    value={signupData.email}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSignupData((p) => ({ ...p, email: val }));
                      setSignupErrors((p) => ({
                        ...p,
                        email: validateEmailField(val, true),
                      }));
                    }}
                    onBlur={() => {
                      const trimmed = signupData.email.trim();
                      setSignupData((p) => ({ ...p, email: trimmed }));
                      setSignupErrors((p) => ({
                        ...p,
                        email: validateEmailField(trimmed, true),
                      }));
                    }}
                    placeholder="you@example.com"
                    className={`w-full min-w-0 bg-[#FAF8F5] border px-3 py-2.5 text-sm sm:text-xs text-[#262523] placeholder-[#9A948C] focus:outline-none ${
                      signupErrors.email
                        ? "border-rose-500"
                        : "border-[#EAE5DF] focus:border-[#262523]"
                    }`}
                  />
                  {signupErrors.email && (
                    <p className="text-[11px] text-rose-600 mt-1">
                      {signupErrors.email}
                    </p>
                  )}
                </div>

                {/* C. Country Code + Mobile Number */}
                <div>
                  <label
                    htmlFor="signup-mobile"
                    className="block text-[10px] uppercase tracking-widest text-[#262523] font-medium mb-1"
                  >
                    Mobile Number <span className="text-rose-600">*</span>
                  </label>
                  <div className="flex gap-1.5 sm:gap-2 w-full min-w-0">
                    <select
                      aria-label="Country code"
                      value={signupData.countryCode}
                      onChange={(e) => {
                        const nextCode = e.target.value;
                        const nextCountry =
                          COUNTRY_CODES.find((c) => c.code === nextCode) ||
                          COUNTRY_CODES[0];
                        setSignupData((p) => ({
                          ...p,
                          countryCode: nextCode,
                        }));
                        if (signupData.mobile) {
                          setSignupErrors((p) => ({
                            ...p,
                            mobile: validateMobileField(
                              signupData.mobile,
                              nextCountry,
                              true
                            ),
                          }));
                        }
                      }}
                      className="w-[82px] sm:w-28 shrink-0 bg-[#FAF8F5] border border-[#EAE5DF] px-1.5 sm:px-2.5 py-2.5 text-xs text-[#262523] focus:outline-none focus:border-[#262523] cursor-pointer"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      id="signup-mobile"
                      type="tel"
                      inputMode="numeric"
                      value={signupData.mobile}
                      onChange={(e) => {
                        const withoutSpaces = e.target.value.replace(/\s+/g, "");
                        setSignupData((p) => ({
                          ...p,
                          mobile: withoutSpaces,
                        }));
                        setSignupErrors((p) => ({
                          ...p,
                          mobile: validateMobileField(
                            withoutSpaces,
                            selectedCountry,
                            true
                          ),
                        }));
                      }}
                      placeholder={`${selectedCountry.digits}-digit number`}
                      className={`flex-1 min-w-0 bg-[#FAF8F5] border px-3 py-2.5 text-sm sm:text-xs text-[#262523] placeholder-[#9A948C] focus:outline-none ${
                        signupErrors.mobile
                          ? "border-rose-500"
                          : "border-[#EAE5DF] focus:border-[#262523]"
                      }`}
                    />
                  </div>
                  {signupErrors.mobile && (
                    <p className="text-[11px] text-rose-600 mt-1">
                      {signupErrors.mobile}
                    </p>
                  )}
                </div>

                {/* D. Password + Visual Strength Meter + Rule Checklist */}
                <div>
                  <label
                    htmlFor="signup-password"
                    className="block text-[10px] uppercase tracking-widest text-[#262523] font-medium mb-1"
                  >
                    Password <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="signup-password"
                      type={showSignupPass ? "text" : "password"}
                      value={signupData.password}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSignupData((p) => ({ ...p, password: val }));
                        setSignupErrors((p) => ({
                          ...p,
                          password: validateStrongPassword(val),
                          confirmPassword: signupData.confirmPassword
                            ? validateConfirmPasswordField(
                                signupData.confirmPassword,
                                val
                              )
                            : "",
                        }));
                      }}
                      placeholder="e.g. Celeste@2026"
                      className={`w-full min-w-0 bg-[#FAF8F5] border pl-3 pr-14 py-2.5 text-sm sm:text-xs text-[#262523] placeholder-[#9A948C] focus:outline-none ${
                        signupErrors.password
                          ? "border-rose-500"
                          : "border-[#EAE5DF] focus:border-[#262523]"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupPass((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 py-1 px-1 text-[10px] uppercase tracking-wider text-[#7A746B] hover:text-[#262523] cursor-pointer"
                    >
                      {showSignupPass ? "Hide" : "Show"}
                    </button>
                  </div>

                  {/* Visual Weak / Medium / Strong Indicator Bar */}
                  {signupData.password && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] uppercase tracking-wider text-[#7A746B]">
                          Password Strength
                        </span>
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-wider ${passwordStrength.textColor}`}
                        >
                          {passwordStrength.label}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[1, 2, 3].map((segment) => (
                          <div
                            key={segment}
                            className={`h-1.5 transition-all duration-300 ${
                              passwordStrength.score >= segment
                                ? passwordStrength.color
                                : "bg-[#EAE5DF]"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-3 gap-y-1 mt-1.5 text-[10px]">
                        <span
                          className={
                            passwordChecks.length
                              ? "text-emerald-700"
                              : "text-[#9A948C]"
                          }
                        >
                          {passwordChecks.length ? "✓" : "•"} 8–20 chars
                        </span>
                        <span
                          className={
                            passwordChecks.upper
                              ? "text-emerald-700"
                              : "text-[#9A948C]"
                          }
                        >
                          {passwordChecks.upper ? "✓" : "•"} Uppercase
                        </span>
                        <span
                          className={
                            passwordChecks.lower
                              ? "text-emerald-700"
                              : "text-[#9A948C]"
                          }
                        >
                          {passwordChecks.lower ? "✓" : "•"} Lowercase
                        </span>
                        <span
                          className={
                            passwordChecks.number
                              ? "text-emerald-700"
                              : "text-[#9A948C]"
                          }
                        >
                          {passwordChecks.number ? "✓" : "•"} Number
                        </span>
                        <span
                          className={
                            passwordChecks.special
                              ? "text-emerald-700"
                              : "text-[#9A948C]"
                          }
                        >
                          {passwordChecks.special ? "✓" : "•"} Special (@#$!)
                        </span>
                      </div>
                    </div>
                  )}

                  {signupErrors.password && (
                    <p className="text-[11px] text-rose-600 mt-1">
                      {signupErrors.password}
                    </p>
                  )}
                </div>

                {/* E. Confirm Password */}
                <div>
                  <label
                    htmlFor="signup-confirm"
                    className="block text-[10px] uppercase tracking-widest text-[#262523] font-medium mb-1"
                  >
                    Confirm Password <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="signup-confirm"
                      type={showConfirmPass ? "text" : "password"}
                      value={signupData.confirmPassword}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSignupData((p) => ({ ...p, confirmPassword: val }));
                        setSignupErrors((p) => ({
                          ...p,
                          confirmPassword: validateConfirmPasswordField(
                            val,
                            signupData.password
                          ),
                        }));
                      }}
                      placeholder="Re-enter your password"
                      className={`w-full min-w-0 bg-[#FAF8F5] border pl-3 pr-14 py-2.5 text-sm sm:text-xs text-[#262523] placeholder-[#9A948C] focus:outline-none ${
                        signupErrors.confirmPassword
                          ? "border-rose-500"
                          : "border-[#EAE5DF] focus:border-[#262523]"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 py-1 px-1 text-[10px] uppercase tracking-wider text-[#7A746B] hover:text-[#262523] cursor-pointer"
                    >
                      {showConfirmPass ? "Hide" : "Show"}
                    </button>
                  </div>
                  {signupErrors.confirmPassword && (
                    <p className="text-[11px] text-rose-600 mt-1">
                      {signupErrors.confirmPassword}
                    </p>
                  )}
                </div>

                {/* F. Terms & Conditions Checkbox */}
                <div className="pt-0.5">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={signupData.acceptTerms}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setSignupData((p) => ({ ...p, acceptTerms: checked }));
                        setSignupErrors((p) => ({
                          ...p,
                          acceptTerms: checked
                            ? ""
                            : "You must agree to the Terms and Conditions to sign up.",
                        }));
                      }}
                      className="mt-0.5 w-4 h-4 accent-[#262523] cursor-pointer shrink-0"
                    />
                    <span className="text-xs sm:text-[11px] text-[#5C5852] leading-snug">
                      I agree to the{" "}
                      <button
                        type="button"
                        onClick={() => setShowTermsModal(true)}
                        className="text-[#262523] font-medium underline hover:text-[#B8934A] cursor-pointer"
                      >
                        Terms and Conditions
                      </button>{" "}
                      and Privacy Policy <span className="text-rose-600">*</span>
                    </span>
                  </label>
                  {signupErrors.acceptTerms && (
                    <p className="text-[11px] text-rose-600 mt-1">
                      {signupErrors.acceptTerms}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#262523] text-white text-[11px] uppercase tracking-widest py-3.5 hover:bg-[#3D3B38] disabled:opacity-50 transition cursor-pointer mt-1"
                >
                  {isSubmitting ? "Creating Account..." : "Create Account"}
                </button>
              </form>

              <p className="text-xs sm:text-[11px] text-[#7A746B] text-center mt-4">
                Already registered?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setBanner(null);
                  }}
                  className="text-[#262523] font-medium underline hover:text-[#B8934A] transition cursor-pointer"
                >
                  Sign In
                </button>
              </p>
            </>
          )}

          {/* ==================== FORGOT PASSWORD FLOW ==================== */}
          {mode === "forgot" && (
            <div>
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setForgotStep(1);
                  setForgotError("");
                  setBanner(null);
                }}
                className="text-[10px] uppercase tracking-widest text-[#B8934A] hover:underline mb-4 cursor-pointer"
              >
                ← Back to Sign In
              </button>

              <h1 className="font-serif text-2xl sm:text-3xl text-[#262523] mb-1">
                Reset Password
              </h1>
              <p className="text-xs text-[#7A746B] mb-5 leading-relaxed">
                {forgotStep === 1 &&
                  "Enter your registered email address to receive a 6-digit verification code."}
                {forgotStep === 2 &&
                  "Enter the 6-digit verification code sent to your email."}
                {forgotStep === 3 &&
                  "Create a strong new password for your CELESTE account."}
              </p>

              {forgotError && (
                <div className="mb-4 px-3 py-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {forgotError}
                </div>
              )}

              {forgotStep === 1 && (
                <form onSubmit={handleSendResetOtp} noValidate className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#262523] font-medium mb-1">
                      Registered Email Address{" "}
                      <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => {
                        setForgotEmail(e.target.value);
                        setForgotError("");
                      }}
                      placeholder="you@example.com"
                      className="w-full min-w-0 bg-[#FAF8F5] border border-[#EAE5DF] px-3 py-2.5 text-sm sm:text-xs text-[#262523] focus:outline-none focus:border-[#262523]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#262523] text-white text-[11px] uppercase tracking-widest py-3.5 hover:bg-[#3D3B38] transition cursor-pointer"
                  >
                    Send Verification Code
                  </button>
                </form>
              )}

              {forgotStep === 2 && (
                <form onSubmit={handleVerifyOtp} noValidate className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#262523] font-medium mb-1">
                      6-Digit Verification OTP{" "}
                      <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={enteredOtp}
                      onChange={(e) => {
                        setEnteredOtp(e.target.value.replace(/\D/g, ""));
                        setForgotError("");
                      }}
                      placeholder="123456"
                      className="w-full min-w-0 bg-[#FAF8F5] border border-[#EAE5DF] px-3 py-2.5 text-sm sm:text-xs tracking-widest text-[#262523] focus:outline-none focus:border-[#262523]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#262523] text-white text-[11px] uppercase tracking-widest py-3.5 hover:bg-[#3D3B38] transition cursor-pointer"
                  >
                    Verify OTP
                  </button>
                </form>
              )}

              {forgotStep === 3 && (
                <form
                  onSubmit={handleResetPasswordSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#262523] font-medium mb-1">
                      New Password <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPass ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => {
                          setNewPassword(e.target.value);
                          setForgotError("");
                        }}
                        placeholder="e.g. Celeste@2026"
                        className="w-full min-w-0 bg-[#FAF8F5] border border-[#EAE5DF] pl-3 pr-14 py-2.5 text-sm sm:text-xs text-[#262523] focus:outline-none focus:border-[#262523]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPass((prev) => !prev)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 py-1 px-1 text-[10px] uppercase tracking-wider text-[#7A746B] hover:text-[#262523] cursor-pointer"
                      >
                        {showNewPass ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#262523] font-medium mb-1">
                      Confirm New Password{" "}
                      <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="password"
                      value={confirmNewPassword}
                      onChange={(e) => {
                        setConfirmNewPassword(e.target.value);
                        setForgotError("");
                      }}
                      placeholder="Re-enter new password"
                      className="w-full min-w-0 bg-[#FAF8F5] border border-[#EAE5DF] px-3 py-2.5 text-sm sm:text-xs text-[#262523] focus:outline-none focus:border-[#262523]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#262523] text-white text-[11px] uppercase tracking-widest py-3.5 hover:bg-[#3D3B38] transition cursor-pointer"
                  >
                    Set New Password
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Terms & Conditions Modal */}
      {showTermsModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowTermsModal(false)}
        >
          <div
            className="bg-[#FAF8F5] border border-[#E6E0D6] max-w-lg w-full max-h-[85vh] flex flex-col p-5 sm:p-8 relative shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowTermsModal(false)}
              className="absolute top-4 right-5 text-xs uppercase tracking-widest text-[#7A746B] hover:text-[#262523] cursor-pointer"
            >
              Close ✕
            </button>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#B8934A] font-medium mb-1">
              CELESTE Legal
            </p>
            <h3 className="font-serif text-xl sm:text-2xl text-[#262523] mb-4">
              Terms and Conditions
            </h3>
            <div className="space-y-3 text-xs text-[#5C5852] leading-relaxed overflow-y-auto pr-1">
              <p>
                By creating a CELESTE Circle account, you agree to provide accurate registration details and keep your account credentials confidential.
              </p>
              <p>
                All formulations, product imagery, and brand assets on CELESTE Beauty are proprietary. Prices are listed in INR inclusive of applicable taxes.
              </p>
              <p>
                For external use only. Always perform a patch test before introducing new botanical actives into your skincare routine.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-[#E6E0D6] flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setSignupData((p) => ({ ...p, acceptTerms: true }));
                  setSignupErrors((p) => ({ ...p, acceptTerms: "" }));
                  setShowTermsModal(false);
                }}
                className="w-full sm:w-auto bg-[#262523] text-white text-[10px] uppercase tracking-widest px-5 py-3 sm:py-2.5 hover:bg-[#3D3B38] transition cursor-pointer"
              >
                Accept &amp; Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}