import { createClient } from "@/lib/supabase/server";

import { KanbanBoard } from "./_components/kanban-board";

export default async function Page() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("kanban_tasks")
    .select("id,title,description,status")
    .order("created_at", { ascending: true });

  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <KanbanBoard initial={(data as any) ?? []} />
    </div>
  );
}
