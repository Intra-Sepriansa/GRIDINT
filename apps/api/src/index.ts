import "dotenv/config";
import cors from "cors";
import express from "express";
import morgan from "morgan";
import multer from "multer";
import { PrismaClient } from "@prisma/client";
import { promises as fs } from "fs";
import path from "path";
import { z } from "zod";
import { PDFDocument } from "pdf-lib";

const prisma = new PrismaClient();
const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 4000;

const uploadDir = path.resolve("uploads");
const exportDir = path.resolve("exports");

async function ensureDirs() {
  await fs.mkdir(uploadDir, { recursive: true });
  await fs.mkdir(exportDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: async (_req, _file, cb) => {
    await ensureDirs();
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext);
    const stamp = Date.now();
    cb(null, `${base}-${stamp}${ext}`);
  },
});

const upload = multer({ storage });

app.use(cors());
app.use(express.json({ limit: "25mb" }));
app.use(morgan("dev"));
app.use("/uploads", express.static(uploadDir));
app.use("/exports", express.static(exportDir));

app.get("/health", (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.get("/api/assets", async (_req, res) => {
  const assets = await prisma.asset.findMany({
    orderBy: { createdAt: "desc" },
  });
  res.json(assets);
});

app.post("/api/assets", upload.single("file"), async (req, res) => {
  const file = req.file;
  if (!file) {
    return res.status(400).json({ error: "File is required" });
  }

  const tagsRaw = req.body?.tags;
  let tags: string[] = [];
  if (typeof tagsRaw === "string") {
    try {
      const parsed = JSON.parse(tagsRaw);
      if (Array.isArray(parsed)) {
        tags = parsed.map(String);
      } else {
        tags = tagsRaw.split(",").map((value: string) => value.trim());
      }
    } catch {
      tags = tagsRaw.split(",").map((value: string) => value.trim());
    }
  }

  const asset = await prisma.asset.create({
    data: {
      name: file.originalname,
      path: `/uploads/${file.filename}`,
      mimeType: file.mimetype,
      size: file.size,
      tags,
    },
  });

  res.status(201).json(asset);
});

const projectInput = z.object({
  name: z.string().min(1),
  canvas: z.record(z.any()),
  metadata: z.record(z.any()),
});

app.get("/api/projects", async (_req, res) => {
  const projects = await prisma.project.findMany({
    orderBy: { updatedAt: "desc" },
  });
  res.json(projects);
});

app.get("/api/projects/:id", async (req, res) => {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id },
  });
  if (!project) {
    return res.status(404).json({ error: "Not found" });
  }
  res.json(project);
});

app.post("/api/projects", async (req, res) => {
  const parsed = projectInput.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const project = await prisma.project.create({
    data: parsed.data,
  });
  res.status(201).json(project);
});

app.put("/api/projects/:id", async (req, res) => {
  const parsed = projectInput.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const project = await prisma.project.update({
    where: { id: req.params.id },
    data: parsed.data,
  });

  res.json(project);
});

app.delete("/api/projects/:id", async (req, res) => {
  await prisma.project.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

const exportInput = z.object({
  name: z.string().min(1),
  format: z.enum(["png", "jpg", "pdf"]),
  dataUrl: z.string().min(1),
});

app.post("/api/exports", async (req, res) => {
  const parsed = exportInput.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  const { name, format, dataUrl } = parsed.data;
  await ensureDirs();

  const base64 = dataUrl.split(",")[1];
  if (!base64) {
    return res.status(400).json({ error: "Invalid dataUrl" });
  }

  if (format === "pdf") {
    const pdfDoc = await PDFDocument.create();
    const bytes = Buffer.from(base64, "base64");
    const isJpg = dataUrl.startsWith("data:image/jpeg");
    const image = isJpg
      ? await pdfDoc.embedJpg(bytes)
      : await pdfDoc.embedPng(bytes);
    const page = pdfDoc.addPage([image.width, image.height]);
    page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
    const pdfBytes = await pdfDoc.save();
    const filename = `${name}-${Date.now()}.pdf`;
    await fs.writeFile(path.join(exportDir, filename), pdfBytes);
    return res.json({
      url: `/exports/${filename}`,
      format: "pdf",
    });
  }

  const filename = `${name}-${Date.now()}.${format}`;
  await fs.writeFile(path.join(exportDir, filename), Buffer.from(base64, "base64"));

  res.json({
    url: `/exports/${filename}`,
    format,
  });
});

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(port, async () => {
  await ensureDirs();
  console.log(`API running on http://localhost:${port}`);
});
