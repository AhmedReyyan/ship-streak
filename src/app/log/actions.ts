"use server";

import { prepareLog, type PrepareLogResult } from "@/lib/post-log";
import type { Builder } from "@/lib/types";

// This will return the signed-in builder, with their time zone, once the
// database tables (#9) are in. Until then every log is refused.
async function getSignedInBuilder(): Promise<Builder | null> {
  return null;
}

/**
 * Checks a log from the form. It doesn't save yet: that needs the database
 * tables (#9), and the form doesn't call it until then.
 */
export async function postLog(formData: FormData): Promise<PrepareLogResult> {
  const builder = await getSignedInBuilder();
  if (!builder) {
    return { ok: false, error: "Sign in to post a log." };
  }

  return prepareLog(
    { text: formData.get("text"), link: formData.get("link") },
    builder,
    new Date(),
  );
}
