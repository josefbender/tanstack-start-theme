import { createFileRoute } from "@tanstack/react-router";
import { ComponentExample } from "@/components/component-example";
import { ModeToggle } from "@/components/theme-toggle";

export const Route = createFileRoute("/")({ component: App });

function App() {
return (
  <>
  <ModeToggle/>
  <ComponentExample />
  </>
);
}