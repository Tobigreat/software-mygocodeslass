export function embedURL(value) {
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol)) return "";
    const host = url.hostname.replace(/^www\./, "");
    const [, kind, video] = url.pathname.split("/");
    let id;
    if (host === "youtu.be") id = kind;
    if (
      ["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)
    ) {
      if (kind === "watch") id = url.searchParams.get("v");
      if (kind === "embed") id = video;
    }
    return id && /^[\w-]{11}$/.test(id)
      ? "https://www.youtube.com/embed/" + id
      : "";
  } catch {
    return "";
  }
}
