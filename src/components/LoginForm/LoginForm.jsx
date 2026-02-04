"use client";
import { useActionState } from "react";
import { loginUser } from "./action";

const initialState = {
    values: {
        email: "",
        password: ""
    },
    errors: undefined
}

export default function LoginForm() {

    const [state, formAction, isPending] = useActionState(loginUser, initialState)
    console.log(state);
    return (
        <form action={formAction} noValidate>

            <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" defaultValue={state.values.email} />
                {state.errors?.email && <p style={{ color: "red" }}>{state.errors.email}</p>}
            </div>
            <div>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" defaultValue={state.values.password} />
                {state.errors?.password && <p style={{ color: "red" }}>{state.errors.password}</p>}
            </div>
            {state.errors?.form && <p style={{ color: "red" }}>{state.errors.form}</p>}
            <button type="submit" disabled={isPending} className="bg-green-400 disabled:bg-gray-400">{isPending ? "logger ind..." : "Log ind"}</button>
        </form>
    );
}