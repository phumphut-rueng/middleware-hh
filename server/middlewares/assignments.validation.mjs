const validateAssignment = (req, res, next) => {
    const body = req.body;
    
    if (!body.Title || !body.Content || !body.Category || !body.Email) {
        return res.status(400).json({
            error: "Missing required fields",
            message: "Title, Content, Category, and Email are required",
        });
    }

    if (body.Category !== "Math" && body.Category !== "English" && body.Category !== "Biology") {
        return res.status(400).json({
            error: "Invalid category",
            message: "Category must be a valid category",
        });
    }

    if (body.Content.length < 500 || body.Content.length > 1000) {
        return res.status(400).json({
            error: "Invalid content",
            message: "Content must be at least 500-1000 characters long",
        });
    }

    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Validate email format
    if (!validateEmail(body.Email)) {
        return res.status(400).json({
            error: "Invalid email",
            message: "Email must be a valid email address",
        });
    }
    
    next();
}

export default validateAssignment;

