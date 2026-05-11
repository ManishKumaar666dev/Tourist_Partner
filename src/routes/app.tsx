import { createFileRoute, Outlet } from "@tanstack/react-router";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <div className="relative mx-auto min-h-screen w-full max-w-md">
      <div className="pb-32">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}
