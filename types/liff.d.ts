declare module '@line/liff' {
  interface Profile {
    userId: string;
    displayName: string;
    pictureUrl?: string;
    statusMessage?: string;
  }

  interface Liff {
    init(config: { liffId: string }): Promise<void>;
    isLoggedIn(): boolean;
    login(): void;
    logout(): void;
    getProfile(): Promise<Profile>;
    sendMessages(messages: any[]): Promise<void>;
    closeWindow(): void;
    isInClient(): boolean;
    getOS(): string;
    getLanguage(): string;
    getAccessToken(): string | null;
    isApiAvailable(name: string): boolean;
    shareTargetPicker(messages: any[]): Promise<any>;
    scanCodeV2(): Promise<{ value: string }>;
  }

  const liff: Liff;
  export default liff;
}
