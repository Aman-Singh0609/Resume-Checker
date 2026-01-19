import { Router } from "express";
import multer from "multer";
import fs from "fs";
import os from "os";
import extractText from "../analyzer/pdfExtract.js";
import { extractSkills } from "../analyzer/score.js";
import { JD_SKILLS } from "../jd_data.js";

const router = Router();
const upload = multer({ dest: os.tmpdir() });

router.post("/", upload.single("resume"), async (req, res) => {
  if (!JD_SKILLS.length) {
    return res.json({ ok: false, error: "Upload JD first" });
  }

  try {
    const text = await extractText(req.file.path);
    fs.unlink(req.file.path, () => {});

    if (!text || text.length < 10) {
      return res.json({ ok: false, error: "Could not extract resume text" });
    }

    const resumeSkills = extractSkills(text);
    const matched = resumeSkills.filter((s) => JD_SKILLS.includes(s));
    const missing = JD_SKILLS.filter((s) => !resumeSkills.includes(s));
    const score = Math.round((matched.length / JD_SKILLS.length) * 100);

    return res.json({
      ok: true,
      result: { matched, missing, score }
    });
  } catch (err) {
    console.error(err);
    res.json({ ok: false, error: "Resume analysis failed" });
  }
});

export default router;
