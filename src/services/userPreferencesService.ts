export interface UserPreferences {
  currency: string;
  lastMessageId?: number;
}

export class UserPreferencesService {
  private preferences: Map<number, UserPreferences> = new Map();

  getCurrency(userId: number): string {
    const prefs = this.preferences.get(userId);
    return prefs?.currency || 'usd';
  }

  setCurrency(userId: number, currency: string): void {
    const prefs = this.preferences.get(userId) || { currency: 'usd' };
    prefs.currency = currency;
    this.preferences.set(userId, prefs);
  }

  getLastMessageId(userId: number): number | undefined {
    const prefs = this.preferences.get(userId);
    return prefs?.lastMessageId;
  }

  setLastMessageId(userId: number, messageId: number): void {
    const prefs = this.preferences.get(userId) || { currency: 'usd' };
    prefs.lastMessageId = messageId;
    this.preferences.set(userId, prefs);
  }

  clearLastMessageId(userId: number): void {
    const prefs = this.preferences.get(userId);
    if (prefs) {
      delete prefs.lastMessageId;
    }
  }

  getPreferences(userId: number): UserPreferences {
    return this.preferences.get(userId) || { currency: 'usd' };
  }

  clearPreferences(userId: number): void {
    this.preferences.delete(userId);
  }

  getUserCount(): number {
    return this.preferences.size;
  }
}

export default new UserPreferencesService();
