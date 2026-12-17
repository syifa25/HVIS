
import { withSupabase } from "npm:@supabase/server@1";

const jsonResponse = (body: object, status = 200) =>
  Response.json(body, { status });

export default {
  fetch: withSupabase({ auth: "none" }, async (req, ctx) => {
    if (req.method !== "POST") {
      return jsonResponse({ error: "Method not allowed." }, 405);
    }

    let body;

    try {
      body = await req.json();
    } catch {
      return jsonResponse({ error: "Format data tidak valid." }, 400);
    }

    const { region_id, category, location, message } = body;

    const uuidPattern =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (
      typeof region_id !== "string" ||
      !uuidPattern.test(region_id) ||
      typeof category !== "string" ||
      !category.trim() ||
      category.length > 100 ||
      typeof message !== "string" ||
      !message.trim() ||
      message.trim().length < 10 ||
      message.trim().length > 2000 ||
      (location != null &&
        (typeof location !== "string" || location.length > 200))
    ) {
      return jsonResponse(
        { error: "Data tidak lengkap atau tidak valid." },
        400
      );
    }

    // Pastikan komunitas tersedia dan menerima aspirasi
    const { data: region, error: regionError } = await ctx.supabaseAdmin
      .from("regions")
      .select("id, allow_public_messages")
      .eq("id", region_id)
      .maybeSingle();

    if (regionError) {
      console.error("Gagal memeriksa komunitas:", regionError);
      return jsonResponse({ error: "Gagal memeriksa komunitas." }, 500);
    }

    if (!region) {
      return jsonResponse({ error: "Komunitas tidak ditemukan." }, 404);
    }

    if (!region.allow_public_messages) {
      return jsonResponse(
        { error: "Komunitas belum menerima aspirasi." },
        403
      );
    }

    // Simpan aspirasi
    const { error: insertError } = await ctx.supabaseAdmin
      .from("citizen_messages")
      .insert({
        region_id,
        category: category.trim(),
        location:
          typeof location === "string" ? location.trim() || null : null,
        message: message.trim(),
        status: "pending",
      });

    if (insertError) {
      console.error("Gagal menyimpan suara warga:", insertError);
      return jsonResponse({ error: "Pesan gagal disimpan." }, 500);
    }

    return jsonResponse(
      {
        success: true,
        message: "Suara warga berhasil dikirim.",
      },
      201
    );
  }),
};
