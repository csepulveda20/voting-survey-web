export class PersonName {
  readonly firstName: string;
  readonly lastName: string;

  private constructor(firstName: string, lastName: string) {
    const f = (firstName ?? '').trim();
    const l = (lastName ?? '').trim();
    if (!f) throw new Error('First name required');
    if (!l) throw new Error('Last name required');
    if (f.length > 100) throw new Error('First name too long');
    if (l.length > 100) throw new Error('Last name too long');
    this.firstName = f;
    this.lastName = l;
    Object.freeze(this);
  }

  static create(firstName: string, lastName: string): PersonName {
    return new PersonName(firstName, lastName);
  }

  toString(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
