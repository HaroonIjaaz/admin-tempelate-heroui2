"use client";

import { Spinner } from "@heroui/spinner";

export default function Loading() {
  return (
    <div
      className=""
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className=""
        style={{
          textAlign: "center",
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <Spinner size="lg" />
      </div>
    </div>
  );
}
