const validationCreateAssignment = (req, res, next) => {
    const { title, content, category, length, status } = req.body || {}

    // Require all fields
    if (
        title === undefined ||
        content === undefined ||
        category === undefined ||
        length === undefined ||
        status === undefined
    ) {
        return res.status(400).json({ message: "ข้อมูลไม่ครบถ้วน (title, content, category, length, status)" })
    }

    // Basic type validations
    if (typeof title !== "string" || title.trim().length === 0) {
        return res.status(400).json({ message: "title ต้องเป็นตัวอักษรและห้ามว่าง" })
    }

    if (typeof content !== "string" || content.trim().length === 0) {
        return res.status(400).json({ message: "content ต้องเป็นตัวอักษรและห้ามว่าง" })
    }

    if (content.length > 500) {
        return res.status(400).json({ message: "content ต้องมีความยาวไม่เกิน 500 ตัวอักษร" })
    }

    if (typeof length !== "number" || !Number.isFinite(length) || length <= 0) {
        return res.status(400).json({ message: "length ต้องเป็นตัวเลขที่มากกว่า 0" })
    }

    if (typeof status !== "boolean") {
        return res.status(400).json({ message: "status ต้องเป็นค่า boolean (true/false)" })
    }

    const allowedCategories = ["Math", "English", "Biology"]
    const isValidCategory = allowedCategories.includes(category)
    if (!isValidCategory) {
        return res.status(401).json({ message: "หมวดหมู่ไม่ถูกต้องกรุณาใส่ Math, English หรือ Biology" })
    }

    next()


}

export default validationCreateAssignment;