import type { ReactNode } from "react";

export type ArtCtx = {
  f: (color: string) => string;
  ink: string;
  sw: number;
  out: boolean;
  sil: boolean;
  eye: string;
};

export type ArtRenderer = (ctx: ArtCtx) => ReactNode;
