"use client";

import { ChangeEvent, useMemo, useState } from "react";
import type { TeamProfile } from "@/lib/types";

type EditableProfile = TeamProfile & {
  isNew?: boolean;
};

const createEmptyProfile = (): EditableProfile => ({
  id: crypto.randomUUID(),
  display_name: "",
  role: "",
  photo_url: "",
  updated_at: new Date().toISOString(),
  isNew: true
});

export function AdminPanel() {
  const [password, setPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [profiles, setProfiles] = useState<EditableProfile[]>([]);
  const [message, setMessage] = useState(
    "\u05D4\u05DB\u05E0\u05D9\u05E1\u05D5 \u05E1\u05D9\u05E1\u05DE\u05EA \u05E0\u05D9\u05D4\u05D5\u05DC \u05DB\u05D3\u05D9 \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05D0\u05E0\u05E9\u05D9 \u05D4\u05E6\u05D5\u05D5\u05EA."
  );
  const [isBusy, setIsBusy] = useState(false);

  const authHeaders = useMemo(
    () => ({
      "Content-Type": "application/json",
      "x-admin-pass": password
    }),
    [password]
  );

  const loadProfiles = async () => {
    setIsBusy(true);

    try {
      const response = await fetch("/api/admin/team", {
        headers: {
          "x-admin-pass": password
        }
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "Unable to load records.");
      }

      setProfiles(
        result.items.map((item: TeamProfile) => ({
          ...item,
          isNew: false
        }))
      );
      setMessage(
        "\u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E0\u05D8\u05E2\u05E0\u05D5. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E2\u05E8\u05D5\u05DA, \u05DC\u05D4\u05D5\u05E1\u05D9\u05E3 \u05D0\u05D5 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05E4\u05E8\u05D5\u05E4\u05D9\u05DC\u05D9\u05DD."
      );
      setIsUnlocked(true);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unexpected error.");
      setIsUnlocked(false);
    } finally {
      setIsBusy(false);
    }
  };

  const updateField = (
    id: string,
    field: keyof Pick<EditableProfile, "display_name" | "role" | "photo_url">,
    value: string
  ) => {
    setProfiles((current) =>
      current.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleUpload = async (id: string, file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("password", password);

    setIsBusy(true);

    try {
      const response = await fetch("/api/admin/team/upload", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "Upload failed.");
      }

      updateField(id, "photo_url", result.url);
      setMessage(
        "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05D5\u05E2\u05DC\u05EA\u05D4 \u05D5\u05E0\u05D5\u05E1\u05E4\u05D4 \u05DC\u05E9\u05D3\u05D4 \u05D4\u05DB\u05EA\u05D5\u05D1\u05EA."
      );
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Upload error.");
    } finally {
      setIsBusy(false);
    }
  };

  const saveProfile = async (profile: EditableProfile) => {
    setIsBusy(true);

    try {
      const isNewProfile = Boolean(profile.isNew) || !profile.id;
      const method = isNewProfile ? "POST" : "PUT";
      const endpoint = isNewProfile ? "/api/admin/team" : `/api/admin/team/${profile.id}`;
      const response = await fetch(endpoint, {
        method,
        headers: authHeaders,
        body: JSON.stringify(profile)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "Save failed.");
      }

      setMessage("\u05D4\u05E4\u05E8\u05D5\u05E4\u05D9\u05DC \u05E0\u05E9\u05DE\u05E8 \u05D1\u05D4\u05E6\u05DC\u05D7\u05D4.");
      await loadProfiles();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Save error.");
    } finally {
      setIsBusy(false);
    }
  };

  const deleteProfile = async (id: string) => {
    setIsBusy(true);

    try {
      const response = await fetch(`/api/admin/team/${id}`, {
        method: "DELETE",
        headers: {
          "x-admin-pass": password
        }
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "Delete failed.");
      }

      setMessage("\u05D4\u05E4\u05E8\u05D5\u05E4\u05D9\u05DC \u05E0\u05DE\u05D7\u05E7.");
      await loadProfiles();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Delete error.");
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <main className="admin-shell">
      <section className="admin-hero soft-card">
        <span className="section-eyebrow">Admin</span>
        <h1>{"\u05E0\u05D9\u05D4\u05D5\u05DC \u05E6\u05D5\u05D5\u05EA \u05D5\u05E4\u05E8\u05D5\u05E4\u05D9\u05DC\u05D9\u05DD"}</h1>
        <p>
          {"\u05D4\u05E1\u05D9\u05E1\u05DE\u05D4 \u05E0\u05D1\u05D3\u05E7\u05EA \u05DE\u05D5\u05DC "}
          <code>ADMIN_PASS</code>
          {". \u05D0\u05D7\u05E8\u05D9 \u05E4\u05EA\u05D9\u05D7\u05D4 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E2\u05E8\u05D5\u05DA \u05E9\u05DD, \u05EA\u05E4\u05E7\u05D9\u05D3 \u05D5\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D3\u05E8\u05DA URL \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9 \u05D0\u05D5 \u05D4\u05E2\u05DC\u05D0\u05D4 \u05DC Storage \u05E9\u05DC Supabase."}
        </p>
      </section>

      <section className="soft-card admin-gate">
        <label htmlFor="password">{"\u05E1\u05D9\u05E1\u05DE\u05EA \u05E0\u05D9\u05D4\u05D5\u05DC"}</label>
        <div className="admin-gate-row">
          <input
            id="password"
            type="password"
            placeholder={"\u05D4\u05E7\u05DC\u05D9\u05D3\u05D5 \u05E1\u05D9\u05E1\u05DE\u05D4"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button type="button" className="primary-button" onClick={() => void loadProfiles()}>
            {"\u05E4\u05EA\u05D9\u05D7\u05EA \u05DE\u05E2\u05E8\u05DB\u05EA"}
          </button>
        </div>
        <p className="admin-status">{message}</p>
      </section>

      {isUnlocked ? (
        <section className="admin-list">
          <div className="admin-toolbar">
            <h2>{"\u05E4\u05E8\u05D5\u05E4\u05D9\u05DC\u05D9\u05DD \u05D1\u05DE\u05E2\u05E8\u05DB\u05EA"}</h2>
            <button
              type="button"
              className="ghost-button"
              onClick={() => setProfiles((current) => [createEmptyProfile(), ...current])}
            >
              {"\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05E8\u05D5\u05E4\u05D9\u05DC \u05D7\u05D3\u05E9"}
            </button>
          </div>

          {profiles.map((profile) => (
            <article className="soft-card admin-card" key={profile.id}>
              <div className="admin-grid">
                <label>
                  <span>{"\u05E9\u05DD \u05DC\u05D4\u05E6\u05D2\u05D4"}</span>
                  <input
                    value={profile.display_name}
                    onChange={(event) =>
                      updateField(profile.id, "display_name", event.target.value)
                    }
                  />
                </label>

                <label>
                  <span>{"\u05EA\u05E4\u05E7\u05D9\u05D3"}</span>
                  <input
                    value={profile.role}
                    onChange={(event) => updateField(profile.id, "role", event.target.value)}
                  />
                </label>
              </div>

              <label>
                <span>{"\u05DB\u05EA\u05D5\u05D1\u05EA \u05EA\u05DE\u05D5\u05E0\u05D4"}</span>
                <input
                  value={profile.photo_url}
                  onChange={(event) => updateField(profile.id, "photo_url", event.target.value)}
                  placeholder="https://..."
                />
              </label>

              <label className="upload-field">
                <span>{"\u05D0\u05D5 \u05D4\u05E2\u05DC\u05D0\u05EA \u05E7\u05D5\u05D1\u05E5"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event: ChangeEvent<HTMLInputElement>) => {
                    const file = event.target.files?.[0];
                    if (file) {
                      void handleUpload(profile.id, file);
                    }
                  }}
                />
              </label>

              {profile.photo_url ? (
                <img className="admin-preview" src={profile.photo_url} alt={profile.display_name} />
              ) : null}

              <div className="admin-actions">
                <button
                  type="button"
                  className="primary-button"
                  disabled={isBusy}
                  onClick={() => void saveProfile(profile)}
                >
                  {"\u05E9\u05DE\u05D9\u05E8\u05D4"}
                </button>
                <button
                  type="button"
                  className="ghost-button"
                  disabled={isBusy || Boolean(profile.isNew)}
                  onClick={() => void deleteProfile(profile.id)}
                >
                  {"\u05DE\u05D7\u05D9\u05E7\u05D4"}
                </button>
              </div>
            </article>
          ))}
        </section>
      ) : null}
    </main>
  );
}
