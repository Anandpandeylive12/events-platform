import puppeteer from "puppeteer";
import Event from "@/models/Event";
import { connectDB } from "@/lib/mongodb";
import { summarizeEvent } from "@/lib/ai";

export async function scrapeSydney() {
  await connectDB();

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });

  await page.goto("https://www.sydney.com/events", {
    waitUntil: "networkidle2",
    timeout: 60000
  });

 
  await new Promise(r => setTimeout(r, 5000));

  await page.evaluate(() => window.scrollBy(0, window.innerHeight * 2));
  await new Promise(r => setTimeout(r, 3000));

  
  const events = await page.evaluate(() => {
    const cards = document.querySelectorAll("div[itemprop='Event']");
    return Array.from(cards).map(el => ({
      title: el.querySelector("h3")?.innerText,
      originalUrl: el.querySelector("a")?.href,
      description: el.querySelector("p")?.innerText,
      imageUrl: el.querySelector("img")?.src,
      sourceName: "Sydney.com",
      city: "Sydney"
    }));
  });

  let saved = 0;

  for (let e of events) {
    if (!e.title || !e.originalUrl) continue;

   
    const summary = await summarizeEvent(e.title, e.description);

    const exists = await Event.findOne({ originalUrl: e.originalUrl });
    if (!exists) {
      await Event.create({
        ...e,
        aiSummary: summary,   
        status: "new",
        lastScrapedAt: new Date()
      });
      saved++;
    }
  }

  await browser.close();
  return saved;
}
