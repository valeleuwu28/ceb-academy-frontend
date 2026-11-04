const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class Email {
  private constructor(public readonly value: string) {}

  static fromString(value: string): Email {
    if (!EMAIL_REGEX.test(value)) {
      throw new Error("Invalid email format");
    }
    return new Email(value.toLowerCase());
  }
}
