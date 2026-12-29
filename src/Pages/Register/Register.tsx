import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { Button, FieldError, Input, Label, TextField } from "@heroui/react";
import { registerSchema } from "./register.zod";
import { sendUserRegister } from "./register.services";
import type { RegisterSchemaType } from "./register.interface";

// the form state is all strings (gender is "" until the user picks one)
type FormValues = Record<keyof RegisterSchemaType, string>;
type FormErrors = Partial<FormValues>;

const initialValues: FormValues = {
  name: "",
  username: "",
  email: "",
  gender: "",
  dateOfBirth: "",
  password: "",
  rePassword: "",
};

const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
] as const;

export default function Register() {
  const navigate = useNavigate();

  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  const handleChange = (field: keyof FormValues) => (value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = registerSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormValues;
        // keep the first error of each field
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const res = await sendUserRegister(result.data);
      toast.success(res.message || "Account created successfully");
      navigate("/login");
    } catch (err) {
      const message = isAxiosError(err)
        ? (err.response?.data?.message ??
          err.response?.data?.error ??
          "Something went wrong, please try again")
        : "Something went wrong, please try again";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md px-4 pt-24 pb-10">
      <div className="rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Create your account</h1>
          <p className="mt-1 text-sm text-gray-500">
            Fill in your details to get started.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <TextField
            name="name"
            value={values.name}
            onChange={handleChange("name")}
            isInvalid={!!errors.name}
          >
            <Label>Name</Label>
            <Input placeholder="John Doe" autoComplete="name" />
            <FieldError>{errors.name}</FieldError>
          </TextField>

          <TextField
            name="username"
            value={values.username}
            onChange={handleChange("username")}
            isInvalid={!!errors.username}
          >
            <Label>Username</Label>
            <Input placeholder="johndoe" autoComplete="username" />
            <FieldError>{errors.username}</FieldError>
          </TextField>

          <TextField
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange("email")}
            isInvalid={!!errors.email}
          >
            <Label>Email</Label>
            <Input placeholder="name@example.com" autoComplete="email" />
            <FieldError>{errors.email}</FieldError>
          </TextField>

          {/* Gender */}
          <fieldset>
            <legend className="mb-1 text-sm font-medium text-gray-800">Gender</legend>
            <div className="grid grid-cols-2 gap-3">
              {genderOptions.map((option) => {
                const selected = values.gender === option.value;
                return (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-main/50 ${
                      selected
                        ? "border-main bg-main/10 text-main"
                        : errors.gender
                          ? "border-red-500 text-gray-700 hover:bg-gray-50"
                          : "border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={option.value}
                      checked={selected}
                      onChange={(e) => handleChange("gender")(e.target.value)}
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                );
              })}
            </div>
            {errors.gender && (
              <p role="alert" className="mt-1 text-xs text-red-500">
                {errors.gender}
              </p>
            )}
          </fieldset>

          {/* Date of birth */}
          <TextField
            name="dateOfBirth"
            type="date"
            value={values.dateOfBirth}
            onChange={handleChange("dateOfBirth")}
            isInvalid={!!errors.dateOfBirth}
          >
            <Label>Date of birth</Label>
            <Input min="1900-01-01" max={today} autoComplete="bday" />
            <FieldError>{errors.dateOfBirth}</FieldError>
          </TextField>

          <TextField
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange("password")}
            isInvalid={!!errors.password}
          >
            <Label>Password</Label>
            <Input placeholder="At least 8 characters" autoComplete="new-password" />
            <FieldError>{errors.password}</FieldError>
          </TextField>

          <TextField
            name="rePassword"
            type="password"
            value={values.rePassword}
            onChange={handleChange("rePassword")}
            isInvalid={!!errors.rePassword}
          >
            <Label>Confirm password</Label>
            <Input placeholder="Repeat your password" autoComplete="new-password" />
            <FieldError>{errors.rePassword}</FieldError>
          </TextField>

          <Button
            type="submit"
            isPending={isSubmitting}
            className="mt-2 w-full bg-main text-white"
          >
            Create account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-main hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}