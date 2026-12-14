import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function ProtectedAdminRoute({ children }) {
  const [session, setSession] = useState(undefined);
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        setStatus("error");
        return;
      }

      setSession(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session === undefined) return;

    let active = true;

    const checkAdmin = async () => {
      if (!session) {
        setStatus("guest");
        return;
      }

      setStatus("checking");

      const { data, error } = await supabase
        .from("admins")
        .select("id")
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (!active) return;

      if (error) {
        setStatus("error");
      } else if (!data) {
        await supabase.auth.signOut();
        if (active) setStatus("denied");
      } else {
        setStatus("allowed");
      }
    };

    checkAdmin();

    return () => {
      active = false;
    };
  }, [session]);

  if (status === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f8f4] text-[#45634b]">
        Memeriksa akses admin...
      </div>
    );
  }

  if (status === "guest" || status === "denied") {
    return <Navigate to="/admin/login" replace />;
  }

  if (status === "error") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f8f4] text-[#a45c52]">
        Gagal memeriksa akses admin. Silakan muat ulang halaman.
      </div>
    );
  }

  return children;
}

export default ProtectedAdminRoute;
