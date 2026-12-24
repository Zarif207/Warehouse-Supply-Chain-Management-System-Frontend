export const AUTH_MESSAGES = {
  loginUnavailable: "Authentication is not connected yet. No credentials were sent.",
  googleUnavailable:
    "Google sign-in will be enabled after the authentication provider is confirmed.",
  googleRegistrationUnavailable:
    "Google registration will be enabled after the authentication provider is confirmed.",
  checkEmail:
    "We sent a confirmation link to your email. Open it, then sign in. If you already have an account, sign in or reset your password.",
  emailConfirmed: "Your email is confirmed. Sign in to continue.",
  emailLinkInvalid: "This confirmation link is not valid any more.",
  verificationSent:
    "If that email has an unverified account, a new confirmation link is on its way.",
  noCompany:
    "You are signed in, but your account is not in a company yet. Ask your company owner to invite you.",
  passwordRecoveryUnavailable: "Password recovery is not connected yet. No email has been sent.",
  passwordMismatch: "Your passwords do not match. Please check again.",
  nameRequired: "Enter your name.",
  emailRequired: "Enter your email address.",
  emailInvalid: "Enter a valid email address, like you@company.com.",
  passwordRequired: "Enter your password.",
  passwordTooShort: "Use at least 12 characters for your password.",
  demoUnavailable: (role: string) =>
    `The demo company is not connected yet, so the ${role} demo cannot be opened. No access was granted.`,
  helpUnavailable: "Help is not connected yet. Please contact your company admin for access.",
  registrationUnavailable: (importDemoData: boolean) =>
    `Registration UI validated successfully. Account creation is not connected yet. Demo data preference: ${importDemoData ? "Import" : "Do not import"}. No information was submitted.`,
  companyNameRequired: "Enter your company name.",
  warehouseNameRequired: "Enter a name for this warehouse.",
  warehouseCodeRequired: "Enter a short code, like DHK.",
  warehouseCodeInvalid: "Use 2–10 letters, numbers or hyphens for the short code.",
  warehouseAddressRequired: "Enter the warehouse address.",
  shelfLayoutInvalid: "Enter a whole number of 1 or more.",
  zonesInvalid: "Enter a whole number of zones between 1 and 26.",
  warehouseSetupUnavailable:
    "Warehouse setup is not connected yet. No warehouse was created and no information was submitted.",
  warehouseSkipUnavailable:
    "Skipping is not connected yet, because there is no company workspace to open. No access was granted.",
  onboardingHelpUnavailable:
    "Help is not connected yet. Please contact your company admin for access.",
} as const;
