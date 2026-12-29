import * as zod from "zod";

// at least: 8 chars, uppercase, lowercase, number, special character, no spaces
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s])\S{8,64}$/;

export const changePasswordSchema = zod
  .object({
    password: zod.string().min(1, "Current password is required"),
    newPassword: zod
      .string()
      .regex(
        PASSWORD_REGEX,
        "Password must be 8+ chars with uppercase, lowercase, number and special character",
      ),
    reNewPassword: zod.string().min(1, "Please confirm the new password"),
  })
  .refine((data) => data.newPassword === data.reNewPassword, {
    path: ["reNewPassword"],
    error: "Passwords do not match",
  })
  .refine((data) => data.newPassword !== data.password, {
    path: ["newPassword"],
    error: "New password must be different from the current one",
  });

export type ChangePasswordSchemaType = zod.infer<typeof changePasswordSchema>;
