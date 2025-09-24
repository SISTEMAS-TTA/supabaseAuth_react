import React, { useState } from "react";
import { supabase } from "../supabase/client";

export default function Login() {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(email);
    try {
      const result = await supabase.auth.signInWithOtp({
        email,
      });
      console.log(result);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        name=""
        id=""
        placeholder="youremail@site.com"
        onChange={(e) => {
          setEmail(e.target.value);
        }}
      />
      <button>Send</button>
    </form>
  );
}
