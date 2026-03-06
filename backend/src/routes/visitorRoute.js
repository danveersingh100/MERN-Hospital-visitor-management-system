import express from "express";
import {getAllVisitor,getVisitorById,createVisitor,updateVisitor,deleteVisitor}from"../controllers/visitorController.js"


const router=express.Router()

router.get("/",getAllVisitor)
router.get("/:id",getVisitorById)
router.post("/",createVisitor)
router.put("/:id",updateVisitor)
router.delete("/:id",deleteVisitor)

export default router ;