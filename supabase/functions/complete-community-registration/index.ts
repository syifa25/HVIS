import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const jsonResponse = (body: object, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });

  try {
    if (req.method !== "POST") {
      return jsonResponse({ error: "Method tidak diizinkan." }, 405);
    }

    const authHeader = req.headers.get("Authorization");

    if (!authHeader?.startsWith("Bearer ")) {
      return jsonResponse({ error: "Token login tidak ditemukan." }, 401);
    }

    const token = authHeader.replace("Bearer ", "");

    
    const supabaseUrl = Deno.env.get("SUPABASE_URL");

    const publishableKeys = JSON.parse(
    Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}"
    );

    const secretKeys = JSON.parse(
    Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"
    );

    const anonKey = Object.values(publishableKeys)[0] as string | undefined;
    const serviceRoleKey = Object.values(secretKeys)[0] as string | undefined;

    if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    console.error("Konfigurasi tidak lengkap:", {
        hasUrl: Boolean(supabaseUrl),
        hasPublishableKey: Boolean(anonKey),
        hasSecretKey: Boolean(serviceRoleKey),
    });

    throw new Error("Konfigurasi Supabase belum lengkap.");
    }

    // Verifikasi identitas pengguna menggunakan JWT.
    const supabaseAuth = createClient(supabaseUrl, anonKey);

    const {
      data: { user },
      error: authError,
    } = await supabaseAuth.auth.getUser(token);

    if (authError || !user) {
      return jsonResponse({ error: "Sesi login tidak valid." }, 401);
    }

    // Pastikan email sudah diverifikasi.
    if (!user.email_confirmed_at) {
      return jsonResponse(
        { error: "Verifikasi email terlebih dahulu." },
        403
      );
    }

    // Nama komunitas diambil dari metadata saat pendaftaran.
    const communityName = user.user_metadata?.community_name;

    if (
      typeof communityName !== "string" ||
      communityName.trim().length < 3 ||
      communityName.trim().length > 80
    ) {
      return jsonResponse(
        { error: "Data nama komunitas tidak valid." },
        400
      );
    }

    // Client khusus backend dengan hak akses service role.
    const supabaseAdmin = createClient(
      supabaseUrl,
      serviceRoleKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    // Buat komunitas sekaligus hubungkan dengan admin.
    const { data, error } = await supabaseAdmin.rpc(
      "create_community_for_admin",
      {
        p_user_id: user.id,
        p_community_name: communityName.trim(),
      }
    );

    if (error) {
      console.error("Pembuatan komunitas gagal:", error.message);

      return jsonResponse(
        { error: "Komunitas gagal dibuat atau akun sudah terdaftar." },
        400
      );
    }

    const region = data?.[0];

    if (!region) {
      throw new Error("Data komunitas tidak ditemukan.");
    }

    return jsonResponse({
      success: true,
      message: "Komunitas berhasil dibuat.",
      community: {
        id: region.region_id,
        name: region.region_name,
        slug: region.region_slug,
        url: `/${region.region_slug}`,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    return jsonResponse(
      { error: "Terjadi kesalahan pada server." },
      500
    );
  }
});
