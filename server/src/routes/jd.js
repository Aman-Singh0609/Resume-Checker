import { Router } from "express";
import multer from "multer";
import fs from "fs";
import os from "os";
import extractText from "../analyzer/pdfExtract.js";
import { extractSkills } from "../analyzer/score.js";
import { setJDSkills } from "../jd_data.js";

const router = Router();
const upload = multer({ dest: os.tmpdir() });

router.post("/", upload.single("jd"), async (req, res) => {
  try {
    const text = await extractText(req.file.path);
    fs.unlink(req.file.path, () => {});

    if (!text || text.length < 10) {
      return res.json({ ok: false, error: "Failed extracting JD text" });
    }

    const skills = extractSkills(text);
    setJDSkills(skills);

    return res.json({ ok: true, skills });
  } catch (err) {
    console.error(err);
    res.json({ ok: false, error: "JD processing failed" });
  }
});

export default router;
