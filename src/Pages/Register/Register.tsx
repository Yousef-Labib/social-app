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
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">Create your account</h1>
      <p className="mt-2 text-slate-500">It takes less than a minute.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            name="name"
            value={values.name}
            onChange={handleChange("name")}
            isInvalid={!!errors.name}
          >
            <Label>Name</Label>
            <Input className="border border-slate-300" placeholder="John Doe" autoComplete="name" />
            <FieldError>{errors.name}</FieldError>
          </TextField>

          <TextField
            name="username"
            value={values.username}
            onChange={handleChange("username")}
            isInvalid={!!errors.username}
          >
            <Label>Username</Label>
            <Input className="border border-slate-300" placeholder="johndoe" autoComplete="username" />
            <FieldError>{errors.username}</FieldError>
          </TextField>
        </div>

        <TextField
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange("email")}
          isInvalid={!!errors.email}
        >
          <Label>Email</Label>
          <Input className="border border-slate-300" placeholder="name@example.com" autoComplete="email" />
          <FieldError>{errors.email}</FieldError>
        </TextField>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Date of birth */}
          <TextField
            name="dateOfBirth"
            type="date"
            value={values.dateOfBirth}
            onChange={handleChange("dateOfBirth")}
            isInvalid={!!errors.dateOfBirth}
          >
            <Label>Date of birth</Label>
            <Input className="border border-slate-300" min="1900-01-01" max={today} autoComplete="bday" />
            <FieldError>{errors.dateOfBirth}</FieldError>
          </TextField>

          {/* Gender */}
          <fieldset>
            <legend className="mb-1 text-sm font-medium text-slate-900">Gender</legend>
            <div className="grid grid-cols-2 gap-2">
              {genderOptions.map((option) => {
                const selected = values.gender === option.value;
                return (
                  <label
                    key={option.value}
                    className={`flex h-10 cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-main/50 ${
                      selected
                        ? "border-main bg-main-soft text-main"
                        : errors.gender
                          ? "border-red-500 text-slate-700 hover:bg-slate-50"
                          : "border-slate-300 text-slate-700 hover:bg-slate-50"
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
        </div>

        <TextField
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange("password")}
          isInvalid={!!errors.password}
        >
          <Label>Password</Label>
          <Input className="border border-slate-300" placeholder="At least 8 characters" autoComplete="new-password" />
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
          <Input className="border border-slate-300" placeholder="Repeat your password" autoComplete="new-password" />
          <FieldError>{errors.rePassword}</FieldError>
        </TextField>

        <Button
          type="submit"
          isPending={isSubmitting}
          className="mt-1 h-12 w-full rounded-full bg-main font-semibold text-white"
        >
          Create account
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-main hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
