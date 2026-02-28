"use server";
import type z from "zod";

import type { registrationSchema } from "@/formSchema/registrationSchema";
import { hash } from "@node-rs/argon2";
import { db } from "@/db/client";
import { auth } from "@/db/schemas/auth";
import { user } from "@/db/schemas/user";

type RegistrationResult =
  | {
      error: true;
      formState: Partial<z.output<typeof registrationSchema>>;
    }
  | {
      error: false;
    };

export async function handleRegister(
  data: z.output<typeof registrationSchema>,
): Promise<RegistrationResult> {
  console.log("server", data);

  const hashedPassword = await hash(data.password);

  console.log("hashedPassword", hashedPassword);

  try {
    const userResult = await db.transaction(async (tx) => {
      const [authResult] = await tx
        .insert(auth)
        .values({
          passwordHash: hashedPassword,
        })
        .returning({
          id: auth.id,
        });

      const [userResult] = await tx
        .insert(user)
        .values({
          username: data.username,
          authId: authResult.id,
        })
        .returning({
          id: user.id,
          username: user.username,
        });

      console.log("userResult", userResult);

      return userResult;
    });

    
  } catch (error) {
    console.error(error)
    return {
      error: true,
      formState: {
        username: "Username is already taken",
      },
    };
  }
}
