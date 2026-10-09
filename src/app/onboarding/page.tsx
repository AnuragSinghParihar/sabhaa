import type { Metadata } from "next";
import { Wizard } from "./wizard";

export const metadata: Metadata = { title: "Set up your company" };

export default function Page() {
  return <Wizard />;
}
