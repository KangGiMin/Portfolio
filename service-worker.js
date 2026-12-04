const homePath = new URL(self.registration.scope).pathname;

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.mode !== "navigate" || request.method !== "GET") return;

  const { pathname } = new URL(request.url);
  if (pathname !== homePath && pathname !== `${homePath}index.html`) return;

  // Ask the server for the page before reusing a cached HTML response.
  event.respondWith(
    fetch(request, { cache: "reload" }).catch(() =>
      fetch(request, { cache: "force-cache" }),
    ),
  );
});
