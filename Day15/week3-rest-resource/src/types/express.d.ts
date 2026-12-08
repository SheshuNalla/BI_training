declare global {
  namespace Express {
    interface Request {
      auth?: {
        uid: string;
        tenantId: string;
      };
    }
  }
}

export {};