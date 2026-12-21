import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";
import { missingKeystaticEnv } from "@/lib/keystatic-status";

let handler: ReturnType<typeof makeRouteHandler> | undefined;

const notConfigured = () =>
  new Response("The content admin is not configured on this deployment.", {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });

const getHandler = () => {
  if (missingKeystaticEnv().length > 0) return undefined;

  handler ??= makeRouteHandler({ config });

  return handler;
};

export async function GET(request: Request) {
  const current = getHandler();

  return current ? current.GET(request) : notConfigured();
}

export async function POST(request: Request) {
  const current = getHandler();

  return current ? current.POST(request) : notConfigured();
}
