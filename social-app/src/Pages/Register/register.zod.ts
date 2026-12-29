import * as zod from "zod";

const NAME_REGEX = /^\p{L}[\p{L}\s'-]{1,28}\p{L}$/u; // letters/spaces/'/- , 3–30 chars
// starts with a letter, then lowercase letters / digits / underscore, 3–20 chars total
const USERNAME_REGEX = /^[a-z][a-z0-9_]{2,19}$/;
const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s])\S{8,64}$/; // upper + lower + digit + special, no spaces
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/; // YYYY-MM-DD

const MIN_AGE = 18;

function isRealDate(value: string): boolean {
  const d = new Date(value);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

function getAge(value: string): number {
  const birth = new Date(value);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const hadBirthday =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());
  if (!hadBirthday) age -= 1;
  return age;
}

export const registerSchema = zod
  .object({
    name: zod
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters")
      .max(30, "Name must be at most 30 characters")
      .regex(NAME_REGEX, "Name can only contain letters and spaces"),

    username: zod
      .string()
      .trim()
      .toLowerCase()
      .regex(
        USERNAME_REGEX,
        "Username must be 3–20 characters, start with a letter and contain only letters, numbers or _",
      ),

    email: zod.email("Enter a valid email address"),

    password: zod
      .string()
      .regex(
        PASSWORD_REGEX,
        "Password must be 8+ chars with uppercase, lowercase, number and special character",
      ),

    rePassword: zod.string().min(1, "Please confirm your password"),

    dateOfBirth: zod
      .string()
      .regex(DATE_REGEX, "Enter a valid date")
      .refine(isRealDate, "Enter a valid date")
      .refine((v) => new Date(v) <= new Date(), "Date can't be in the future")
      .refine((v) => getAge(v) >= MIN_AGE, `Your age must be ${MIN_AGE} or above`),

    gender: zod.enum(["male", "female"], { error: "Please select your gender" }),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    error: "Passwords do not match",
  });
