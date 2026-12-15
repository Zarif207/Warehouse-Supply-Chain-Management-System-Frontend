export const AUTH_MESSAGES = {
  loginUnavailable:
    "Authentication is not connected yet. No credentials were sent.",
  googleUnavailable:
    "Google sign-in will be enabled after the authentication provider is confirmed.",
  googleRegistrationUnavailable:
    "Google registration will be enabled after the authentication provider is confirmed.",
  passwordRecoveryUnavailable:
    "Password recovery is not connected yet. No email has been sent.",
  passwordMismatch: "Your passwords do not match. Please check again.",
  registrationUnavailable: (importDemoData: boolean) =>
    `Registration UI validated successfully. Account creation is not connected yet. Demo data preference: ${importDemoData ? "Import" : "Do not import"}. No information was submitted.`,
} as const;
