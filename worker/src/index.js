const FILES = new Set(["clash.yaml", "clash-fast.yaml", "sub.txt", "status.json"]);

export default {
  async fetch(request, env) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405 });
    }

    const url = new URL(request.url);
    const secret = env.SECRET_PATH || "";
    const prefix = `/${secret}/`;
    if (!secret || !url.pathname.startsWith(prefix)) {
      return new Response("Not found", { status: 404 });
    }

    const file = url.pathname.slice(prefix.length);
    if (!FILES.has(file)) {
      return new Response("Not found", { status: 404 });
    }

    const token = env.GITHUB_TOKEN;
    if (!token) {
      return new Response("Not configured", { status: 500 });
    }

    const api = `https://api.github.com/repos/Cohesive90/v2cross-sub-data/contents/${file}?ref=data`;
    const upstream = await fetch(api, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github.raw",
        "User-Agent": "v2cross-worker",
      },
    });

    if (!upstream.ok) {
      return new Response("Upstream error", { status: 502 });
    }

    const contentType = file.endsWith(".json")
      ? "application/json; charset=utf-8"
      : "text/plain; charset=utf-8";
    const headers = new Headers({
      "Content-Type": contentType,
      "Cache-Control": "no-store",
    });

    return new Response(upstream.body, { status: 200, headers });
  },
};
