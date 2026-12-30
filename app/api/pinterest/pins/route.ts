import type { NextRequest } from "next/server";
import { pins } from "@/lib/pinterest/client";
import { json, withPinterest } from "@/lib/pinterest/guard";

export const dynamic = "force-dynamic";

export const GET = (req: NextRequest) =>
  withPinterest(async (token) => {
    const board = req.nextUrl.searchParams.get("board") ?? "";
    if (!/^\d{1,30}$/.test(board)) return json({ error: "failed" }, 400);
    return json(await pins(token, board, req.nextUrl.searchParams.get("bookmark") ?? ""));
  });
