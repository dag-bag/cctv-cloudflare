export default {
  async fetch(request, env, ctx) {
    // Only cache GET requests
    if (request.method !== "GET") {
      return fetch(request);
    }

    const url = new URL(request.url);

    // ❌ API routes ko cache mat karo
    if (url.pathname.startsWith("/api")) {
      return fetch(request);
    }

    const cache = caches.default;

    // Cache check
    let response = await cache.match(request);

    if (!response) {
      response = await fetch(request);

      // Sirf successful response cache karo
      if (response.status === 200) {
        response = new Response(response.body, response);

        response.headers.set(
          "Cache-Control",
          "public, max-age=0, s-maxage=86400"
        );

        // Background me cache store
        ctx.waitUntil(cache.put(request, response.clone()));
      }
    }

    return response;
  },
};
