"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { UserRound } from "lucide-react";

export function AvatarPicker({
  value,
  disabled = false,
  onChange,
}: {
  value?: string;
  disabled?: boolean;
  onChange?: (file: File) => void;
}) {
  const [preview, setPreview] = useState("");
  useEffect(() => {
    if (!preview) return;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);
  const src = preview || value;
  return (
    <label className="avatar-picker">
      Avatar
      <span className="avatar-picker-preview">
        {src ? (
          <Image src={src} alt="Avatar preview" width={64} height={64} unoptimized />
        ) : (
          <span className="avatar-picker-placeholder" aria-hidden="true">
            <UserRound size={24} />
          </span>
        )}
        <input
          type="file"
          name="avatar"
          accept="image/*"
          disabled={disabled}
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            setPreview(URL.createObjectURL(file));
            onChange?.(file);
          }}
        />
      </span>
    </label>
  );
}
