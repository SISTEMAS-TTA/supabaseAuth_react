import { supabase } from "../supabase/client";
import TaskForm from "../components/TaskForm";

export default function Home() {
  return (
    <div>
      <h2 className="">Home</h2>
      <button onClick={() => supabase.auth.signOut()}>Logout.</button>
      <TaskForm />
    </div>
  );
}
