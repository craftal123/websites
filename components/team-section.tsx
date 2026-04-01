"use client";

import { useEffect, useMemo, useState } from "react";
import { getPublicSupabaseClient } from "@/lib/supabase/public";
import type { TeamProfile } from "@/lib/types";
import { SectionTitle } from "./section-title";

const fallbackTeam: TeamProfile[] = [
  {
    id: "fallback-1",
    display_name: "\u05E9\u05DD \u05D0\u05D9\u05E9 \u05E6\u05D5\u05D5\u05EA \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4",
    role: "\u05DE\u05D5\u05DE\u05DC\u05E5 \u05DC\u05D4\u05D7\u05DC\u05D9\u05E3 \u05D3\u05E8\u05DA \u05D0\u05D6\u05D5\u05E8 \u05D4\u05E0\u05D9\u05D4\u05D5\u05DC",
    photo_url:
      "https://images.pexels.com/photos/35240990/pexels-photo-35240990.jpeg?auto=compress&cs=tinysrgb&w=900",
    updated_at: new Date().toISOString()
  },
  {
    id: "fallback-2",
    display_name: "\u05E4\u05E8\u05D5\u05E4\u05D9\u05DC \u05E0\u05D5\u05E1\u05E3",
    role: "\u05DC\u05D9\u05D5\u05D5\u05D9, \u05DC\u05D9\u05E7\u05D5\u05D8, \u05D5\u05D4\u05D3\u05E8\u05DB\u05D4",
    photo_url:
      "https://images.pexels.com/photos/32563087/pexels-photo-32563087.jpeg?auto=compress&cs=tinysrgb&w=900",
    updated_at: new Date().toISOString()
  }
];

export function TeamSection() {
  const [profiles, setProfiles] = useState<TeamProfile[]>(fallbackTeam);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");

  useEffect(() => {
    const supabase = getPublicSupabaseClient();

    if (!supabase) {
      setStatus("fallback");
      return;
    }

    let active = true;

    const loadProfiles = async () => {
      const { data, error } = await supabase
        .from("team_profiles")
        .select("id, display_name, role, photo_url, updated_at")
        .order("updated_at", { ascending: false });

      if (!active) {
        return;
      }

      if (error || !data || data.length === 0) {
        setStatus("fallback");
        return;
      }

      setProfiles(data);
      setStatus("ready");
    };

    void loadProfiles();

    const intervalId = window.setInterval(() => {
      void loadProfiles();
    }, 60000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  const hint = useMemo(() => {
    if (status === "loading") {
      return "\u05D8\u05D5\u05E2\u05DF \u05DB\u05E2\u05EA \u05D0\u05EA \u05E4\u05E8\u05D5\u05E4\u05D9\u05DC\u05D9 \u05D4\u05E6\u05D5\u05D5\u05EA \u05DE\u05EA\u05D5\u05DA Supabase.";
    }

    if (status === "fallback") {
      return "\u05DE\u05D5\u05E6\u05D2\u05D9\u05DD \u05DB\u05E2\u05EA \u05E4\u05E8\u05D9\u05D8\u05D9 \u05D3\u05D5\u05D2\u05DE\u05D4 \u05E2\u05D3 \u05E9\u05D9\u05D7\u05D5\u05D1\u05E8\u05D5 \u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05E6\u05D5\u05D5\u05EA \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9\u05D9\u05DD.";
    }

    return "\u05D4\u05E4\u05E8\u05D5\u05E4\u05D9\u05DC\u05D9\u05DD \u05DE\u05EA\u05E2\u05D3\u05DB\u05E0\u05D9\u05DD \u05D9\u05E9\u05D9\u05E8\u05D5\u05EA \u05DE\u05D4\u05DE\u05E2\u05E8\u05DB\u05EA.";
  }, [status]);

  return (
    <section className="content-section" id="team">
      <SectionTitle
        eyebrow={"\u05E6\u05D5\u05D5\u05EA \u05DE\u05D5\u05D1\u05D9\u05DC"}
        title={"\u05D0\u05E0\u05E9\u05D9\u05DD, \u05E4\u05E0\u05D9\u05DD \u05D5\u05E9\u05DE\u05D5\u05EA \u05E9\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D1\u05E7\u05DC\u05D5\u05EA"}
        description={hint}
      />
      <div className="card-grid team-grid">
        {profiles.map((profile) => (
          <article className="team-card rise-card" key={profile.id}>
            <img src={profile.photo_url} alt={profile.display_name} />
            <div>
              <h3>{profile.display_name}</h3>
              <p>{profile.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
