const PORT = Deno.env.get("PORT") || 8080;
const SERVER_CONFIG = {
  port: PORT,
  hostname: "0.0.0.0"
};

Deno.serve(SERVER_CONFIG, async (req) => {
  const url = new URL(req.url);
  let pathname = url.pathname;

  if (pathname === "/") {
    pathname = "/index.html";
  }

  try {
    const file = await Deno.readFile(`./static${pathname}`);
    const ext = pathname.split(".").pop();
    const contentTypes = {
      "html": "text/html",
      "css": "text/css",
      "js": "text/javascript",
      "png": "image/png",
      "jpg": "image/jpeg",
      "svg": "image/svg+xml"
    };
    return new Response(file, {
      headers: { "content-type": contentTypes[ext] || "text/plain" },
    });
  } catch {
    return new Response("404 Not Found", { status: 404 });
  }
});
