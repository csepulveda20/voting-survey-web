export class VotingWindow {
  readonly startsAt: Date;
  readonly endsAt: Date;

  private constructor(startsAt: Date, endsAt: Date) {
    if (!startsAt) throw new Error('Start date required');
    if (!endsAt) throw new Error('End date required');
    if (startsAt.getTime() >= endsAt.getTime()) throw new Error('Start must be earlier than end');
    this.startsAt = startsAt;
    this.endsAt = endsAt;
    Object.freeze(this);
  }

  static create(startsAt: Date | string, endsAt: Date | string): VotingWindow {
    const s = typeof startsAt === 'string' ? new Date(startsAt) : startsAt;
    const e = typeof endsAt === 'string' ? new Date(endsAt) : endsAt;
    return new VotingWindow(s, e);
  }

  hasStarted(now: Date = new Date()): boolean {
    return now.getTime() >= this.startsAt.getTime();
  }
  hasEnded(now: Date = new Date()): boolean {
    return now.getTime() > this.endsAt.getTime();
  }
  isActive(now: Date = new Date()): boolean {
    return this.hasStarted(now) && !this.hasEnded(now);
  }
  remaining(now: Date = new Date()): number {
    // milliseconds remaining; 0 if ended
    const diff = this.endsAt.getTime() - now.getTime();
    return diff > 0 ? diff : 0;
  }
}
