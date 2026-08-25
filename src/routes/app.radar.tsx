import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/app/radar")({
  beforeLoad: () => {
    throw redirect({ to: "/app" });
  },
  component: () => null,
});
