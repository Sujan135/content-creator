"use client";

import { Button, Input } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { registrationSchema } from "@/formSchema/registrationSchema";
import { handleRegister } from "./actions";

export function RegisterInnerPage() {
  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(registrationSchema),
    mode: "onTouched",
    defaultValues: {
      password: "",
      username: "",
      confirmPassword: "",
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    console.log("Form Data:", data);

    const result = await handleRegister(data);

    if (result.error) {
      setError("username", { message: result.formState.username || "" });
    }
  });

  return (
    <form
      onSubmit={onSubmit}
      className="container mx-auto bg-slate-200 my-20 px-5 py-2 gap-2 flex rounded-lg flex-col"
    >
      <h1>Register for Content Creator</h1>
      <Controller
        control={control}
        name="username"
        render={({ field, fieldState: { error } }) => (
          <Input
            {...field}
            placeholder="Username / Email"
            errorMessage={error?.message}
            isInvalid={!!error}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field, fieldState: { error } }) => (
          <Input
            {...field}
            placeholder="Password"
            type="password"
            errorMessage={error?.message}
            isInvalid={!!error}
          />
        )}
      />
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field, fieldState: { error } }) => (
          <Input
            {...field}
            placeholder="Confirm Password"
            type="password"
            errorMessage={error?.message}
            isInvalid={!!error}
          />
        )}
      />
      <Button type="submit" isDisabled={isSubmitting || !isDirty}>
        Register
      </Button>
    </form>
  );
}
