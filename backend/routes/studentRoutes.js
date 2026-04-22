const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

router.post("/", async (req,res)=> res.json(await new Student(req.body).save()));
router.get("/", async (req,res)=> res.json(await Student.find()));
router.delete("/:id", async (req,res)=> {
  await Student.findByIdAndDelete(req.params.id);
  res.json({msg:"Deleted"});
});

module.exports = router;