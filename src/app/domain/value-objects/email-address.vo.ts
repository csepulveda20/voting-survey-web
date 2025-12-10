const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export class EmailAddress {
  private readonly _value: string;

  private constructor(value: string) {
    const trimmed = (value ?? '').trim();
    if (!trimmed) throw new Error('Email required');
    if (trimmed.length > 256) throw new Error('Email too long');
    if (!EMAIL_REGEX.test(trimmed)) throw new Error('Invalid email format');
    this._value = trimmed;
    Object.freeze(this);
  }

  static create(value: string): EmailAddress {
    return new EmailAddress(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }
}
