import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button, FieldError, Input, Label, TextField } from "@heroui/react";
import { toast } from "react-toastify";
import { loginSchema } from "./login.zod";
import { loginUser } from "../../Services/auth.services";
import { getErrorMessage, saveAuth } from "../../Services/helpers";

type FormValues = { email: string; password: string };
type FormErrors = Partial<FormValues>;

export default function Login() {
  const navigate = useNavigate();

  const [values, setValues] = useState<FormValues>({ email: "", password: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(field: keyof FormValues) {
    return (value: string) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // 1) validate with zod
    const result = loginSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormValues;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    // 2) call the API
    setIsLoading(true);
    try {
      const res = await loginUser(result.data);
      console.log(res); // check the real response here
      saveAuth(res.data.token, res.data.user); // save token + user in the browser
      toast.success("Welcome back!");
      navigate("/");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">Welcome back</h1>
      <p className="mt-2 text-slate-500">Log in to see what your friends are posting.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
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

        <TextField
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange("password")}
          isInvalid={!!errors.password}
        >
          <Label>Password</Label>
          <Input className="border border-slate-300" placeholder="Your password" autoComplete="current-password" />
          <FieldError>{errors.password}</FieldError>
        </TextField>

        <Button
          type="submit"
          isPending={isLoading}
          className="mt-1 h-12 w-full rounded-full bg-main font-semibold text-white"
        >
          Log in
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-slate-500">
        New to Connect?{" "}
        <Link to="/register" className="font-semibold text-main hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
