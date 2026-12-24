import { useState } from "react";
import { useNavigate } from "react-router";
import { Button, FieldError, Input, Label, TextField } from "@heroui/react";
import { Lock1 } from "iconsax-reactjs";
import { toast } from "react-toastify";
import { changePasswordSchema } from "./changePassword.zod";
import { changePassword } from "../../Services/auth.services";
import { getErrorMessage } from "../../Services/helpers";

type FormValues = { password: string; newPassword: string; reNewPassword: string };
type FormErrors = Partial<FormValues>;

const initialValues: FormValues = { password: "", newPassword: "", reNewPassword: "" };

export default function ChangePassword() {
  const navigate = useNavigate();

  const [values, setValues] = useState<FormValues>(initialValues);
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

    const result = changePasswordSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormValues;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      const res = await changePassword({
        password: result.data.password,
        newPassword: result.data.newPassword,
      });
      console.log(res); // check the real response here

      // the API gives us a NEW token after changing the password, so we replace the old one
      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
      }

      toast.success("Password changed successfully");
      setValues(initialValues);
      navigate("/");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl border border-slate-200 bg-white p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-main-soft text-main">
            <Lock1 size="22" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">Change password</h1>
            <p className="text-sm text-slate-500">Choose a new password for your account.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <TextField
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange("password")}
            isInvalid={!!errors.password}
          >
            <Label>Current password</Label>
            <Input className="border border-slate-300" autoComplete="current-password" />
            <FieldError>{errors.password}</FieldError>
          </TextField>

          <TextField
            name="newPassword"
            type="password"
            value={values.newPassword}
            onChange={handleChange("newPassword")}
            isInvalid={!!errors.newPassword}
          >
            <Label>New password</Label>
            <Input className="border border-slate-300" autoComplete="new-password" />
            <FieldError>{errors.newPassword}</FieldError>
          </TextField>

          <TextField
            name="reNewPassword"
            type="password"
            value={values.reNewPassword}
            onChange={handleChange("reNewPassword")}
            isInvalid={!!errors.reNewPassword}
          >
            <Label>Confirm new password</Label>
            <Input className="border border-slate-300" autoComplete="new-password" />
            <FieldError>{errors.reNewPassword}</FieldError>
          </TextField>

          <Button
            type="submit"
            isPending={isLoading}
            className="mt-1 h-12 w-full rounded-full bg-main font-semibold text-white"
          >
            Save new password
          </Button>
        </form>
      </div>
    </div>
  );
}
