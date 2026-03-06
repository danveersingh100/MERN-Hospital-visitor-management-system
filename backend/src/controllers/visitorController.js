import Visitor from "../models/visitorModel.js";

export async function getAllVisitor(_, res) {
    try {
        const visitors = await Visitor.find().sort({ createdAt: -1 });
        res.status(200).json(visitors);
    } catch (error) {
        console.error("Error in getAllVisitor Controllers", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function getVisitorById(req, res) {
    try {
        const visitors = await Visitor.findById(req.params.id);
        if (!visitors) return res.status(404).json({ message: "Visitor Not Found" });
        res.status(200).json(visitors);
    } catch (error) {
        console.error("Error in getVisitorById Controller", error);
        res.status(500).json({ message: "Internal server error" });
    }
}


export async function createVisitor(req, res) {
    try {
        const { visitorName, phone, email, purpose, visitTo } = req.body;

        if (!visitorName || !phone || !email || !purpose || !visitTo) {
            return res.status(404).json({ message: "All required fields must be filled" });
        }

        const visitors = new Visitor({
            visitorName,
            phone,
            email,
            purpose,
            visitTo
            
        });

        const savedVisitor = await visitors.save();
        res.status(201).json(savedVisitor);

    } catch (error) {
        console.error("Error in Create Visitor controller", error);
        res.status(500).json({ message: "Internal server error" });
    }
}


export async function updateVisitor(req, res) {
    try {
        const updatedVisitor = await Visitor.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedVisitor)
            return res.status(404).json({ message: "Visitor not Found" });

        res.status(200).json(updatedVisitor);
    } catch (error) {
        console.error("Error in updateVisitor controller", error);
        res.status(500).json({ message: "Internal server Error" });
    }
}



export async function deleteVisitor(req, res) {
    try {
        const deletedVisitor = await Visitor.findByIdAndDelete(req.params.id);
        if (!deletedVisitor) return res.status(404).json({ message: "Visitor not Found" });
        res.status(200).json({ message: "Visitor Deleted Successfully" });
    } catch (error) {
        console.error("Error in deleteVisitor Controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

