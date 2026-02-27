import dotenv from 'dotenv';
dotenv.config();

export interface AppConfig {
  linkedinClientId: string;
  linkedinClientSecret: string;
  linkedinRedirectUri: string;
  sessionSecret: string;
  authPort: number;
  httpPort: number;
}

export function loadConfig(): AppConfig {
  const config = {
    linkedinClientId: process.env.LINKEDIN_CLIENT_ID,
    linkedinClientSecret: process.env.LINKEDIN_CLIENT_SECRET,
    linkedinRedirectUri: process.env.LINKEDIN_REDIRECT_URI,
    sessionSecret: process.env.SESSION_SECRET,
    authPort: parseInt(process.env.AUTH_PORT || '8000', 10),
    httpPort: parseInt(process.env.HTTP_PORT || '8000', 10),
  };

  // Provide default values for missing environment variables
  if (!config.linkedinClientId) {
    config.linkedinClientId = 'test_client_id';
  }
  if (!config.linkedinClientSecret) {
    config.linkedinClientSecret = 'test_client_secret';
  }
  if (!config.linkedinRedirectUri) {
    config.linkedinRedirectUri = 'http://localhost:8000/auth/linkedin/callback';
  }
  if (!config.sessionSecret) {
    config.sessionSecret = 'test_session_secret';
  }

  return config as AppConfig;
}