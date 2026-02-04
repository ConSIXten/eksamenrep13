"use server";
import { z } from "zod";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { loginSchema } from "@/lib/schemas";

// const loginSchema = z.object({
//     email: z.email("indtast en gyldig email"),
//     password: z.string().min(6, "password skal være mindst 6 tegn langt")
// });

export async function loginUser(prevState, formData) {

    const cookieStore = await cookies();
    const email = formData.get("email");
    const password = formData.get("password");



    if (email === prevState.values.email && password === prevState.values.password) {
        return prevState; //ingen ændring

    }

    //valider her -- validation logic here
    //npm i zod
    const result = loginSchema.safeParse({ email, password });

    if (!result.success) {
        console.log(z.flattenError(result.error).fieldErrors)

        return {
            values: { email, password },
            errors: z.flattenError(result.error).fieldErrors
        };
    }
    //når man sender noget til en formular, så er det altid post
    //fetch api kan bruges til at sende data til backend
    //den er lidt fatsvag, så vi sender headers med, og fortæller den at det er json vi sender.
    //og så laver vi body til json string(ify)
    const response = await fetch("http://localhost:4000/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
        return {
            values: { email, password },
            errors: { form: ["forkert email eller password"] }
        };
    }
    //console.log(response)
    const data = await response.json();
    console.log(data);

    cookieStore.set("accessToken", data.accessToken,)
    cookieStore.set("username", data.name)


    return redirect("/")
}
//her kan vi gemme token i en cookie eller session
//redirect til en beskyttet side