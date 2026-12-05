import { describe, expect, test } from "bun:test";
import { mediaItems } from "./media";

const MONTHS = {
  Jan: 1,
  Fev: 2,
  Mar: 3,
  Abr: 4,
  Mai: 5,
  Jun: 6,
  Jul: 7,
  Ago: 8,
  Set: 9,
  Out: 10,
  Nov: 11,
  Dez: 12,
};

function toTimestamp(date) {
  const [day, month, year] = date.split(" ");
  const monthNumber = MONTHS[month];
  expect(monthNumber, `mês desconhecido em "${date}"`).toBeNumber();
  return new Date(Number(year), monthNumber - 1, Number(day)).getTime();
}

describe("IGOV.IA na mídia", () => {
  test("traz os dois vídeos do YouTube solicitados", () => {
    const urls = mediaItems.map((item) => item.url);
    expect(urls).toContain("https://www.youtube.com/watch?v=wwK7_xw5VJc");
    expect(urls).toContain("https://www.youtube.com/watch?v=zDUUJub4B_g");
  });

  test("cada vídeo aponta para o próprio ID do YouTube", () => {
    const videos = mediaItems.filter((item) => item.videoId);
    expect(videos.length).toBeGreaterThanOrEqual(2);
    for (const video of videos) {
      expect(video.url).toContain(`watch?v=${video.videoId}`);
      expect(video.image).toContain(`vi/${video.videoId}/`);
      expect(video.category).toBe("Vídeo");
    }
  });

  test("todas as matérias têm título, link, imagem e categoria", () => {
    for (const item of mediaItems) {
      expect(item.title.length).toBeGreaterThan(0);
      expect(item.url.startsWith("https://")).toBe(true);
      expect(item.image.startsWith("https://")).toBe(true);
      expect(item.category.length).toBeGreaterThan(0);
    }
  });

  test("os dois vídeos trazem a data de publicação informada", () => {
    const datesByVideo = Object.fromEntries(
      mediaItems
        .filter((item) => item.videoId)
        .map((item) => [item.videoId, item.date]),
    );
    expect(datesByVideo["wwK7_xw5VJc"]).toBe("12 Nov 2026");
    expect(datesByVideo["zDUUJub4B_g"]).toBe("15 Nov 2026");
  });

  test("as matérias datadas vêm da mais recente para a mais antiga", () => {
    // Os vídeos ficam em destaque no topo; a ordem cronológica vale para as matérias.
    const dated = mediaItems.filter((item) => item.date && !item.videoId);
    const stamps = dated.map((item) => toTimestamp(item.date));
    for (let i = 1; i < stamps.length; i += 1) {
      expect(stamps[i]).toBeLessThanOrEqual(stamps[i - 1]);
    }
  });
});
