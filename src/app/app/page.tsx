import type { Metadata } from "next";
import { Workspace } from "./workspace";

export const metadata: Metadata = { title: "Council room" };

export default function Page() {
  return <Workspace />;
}
