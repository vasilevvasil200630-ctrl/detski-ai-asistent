"use client";

import { ClassroomWorkModule } from "@/components/classroom/ClassroomWorkModule";
import { useMe } from "@/lib/client/useMe";

export default function RabotaSDecaPage() {
  const { user } = useMe();
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <ClassroomWorkModule teacher={user} />
    </main>
  );
}
