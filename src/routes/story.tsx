import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/story")({
  beforeLoad: () => {
    throw redirect({ to: "/about", statusCode: 301 });
  },
});
