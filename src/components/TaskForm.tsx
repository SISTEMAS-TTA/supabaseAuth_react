import React, { useState } from "react";
import { supabase } from "../supabase/client";

export default function TaskForm() {
  const [taskName, setTaskName] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(taskName);
    try {
      const result = await supabase.from("tasks").insert({
        name: taskName,
      });
      console.log(result);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="taskName"
          id=""
          placeholder="write a task name"
          onChange={(e) => setTaskName(e.target.value)}
        />
        <button>Add</button>
      </form>
    </div>
  );
}
