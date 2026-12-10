const SITE = "https://arshyancjs1-dev.github.io/hami-invite-page/";

function htmlEscape(s) {
  return s.replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function validToken(token) {
  return /^[A-Za-z0-9_-]{40,50}$/.test(token || "");
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const token = url.searchParams.get("token") || "";

    if (!validToken(token)) {
      return new Response("Invalid invitation", { status: 400 });
    }

    const destination = new URL(SITE);
    destination.searchParams.set("token", token);

    if (url.searchParams.get("photo") === "1") {
      destination.searchParams.set("photo", "1");
    }

    const image =
      "https://picsum.photos/1200/630?random=" +
      encodeURIComponent(Date.now() + "-" + Math.random());

    const ua = request.headers.get("user-agent") || "";
    const crawler =
      /telegrambot|facebookexternalhit|facebot|twitterbot|whatsapp|instagram|discordbot|slackbot|linkedinbot/i.test(ua);

    if (!crawler) {
      return Response.redirect(destination.toString(), 302);
    }

    const safeImage = htmlEscape(image);
    const safeUrl = htmlEscape(destination.toString());

    return new Response(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>HAMI Invitation</title>
<meta property="og:type" content="website">
<meta property="og:title" content="HAMI Invitation">
<meta property="og:description" content="You have received a HAMI connection invitation.">
<meta property="og:url" content="${safeUrl}">
<meta property="og:image" content="${safeImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${safeImage}">
<meta http-equiv="refresh" content="0;url=${safeUrl}">
</head>
<body>
<a href="${safeUrl}">Open HAMI invitation</a>
</body>
</html>`, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff"
      }
    });
  }
};
