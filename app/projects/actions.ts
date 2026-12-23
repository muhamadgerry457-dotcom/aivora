"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createProject(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const projectType = String(formData.get("project_type") ?? "website");

  if (name.length < 2 || name.length > 70) {
    redirect("/projects?error=" + encodeURIComponent("Nama proyek harus terdiri dari 2–70 karakter."));
  }

  if (description.length > 500) {
    redirect("/projects?error=" + encodeURIComponent("Deskripsi maksimal 500 karakter."));
  }

  if (!["website", "android", "both"].includes(projectType)) {
    redirect("/projects?error=" + encodeURIComponent("Jenis proyek tidak valid."));
  }

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { error } = await supabase.from("projects").insert({
    owner_id: user.id,
    name,
    description,
    project_type: projectType,
    status: "planning",
  });

  if (error) {
    redirect("/projects?error=" + encodeURIComponent("Proyek gagal disimpan. Silakan coba lagi."));
  }

  redirect("/projects?created=1");
}
