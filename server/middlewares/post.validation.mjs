export function validatePost(req, res, next) {
    if(!req.body.title){
        return res.status(400).json({ message: "Title is required" });
    }

    if(!req.body.content){
        return res.status(400).json({ message: "Content is required" });
    }

    if(!req.body.category){
        return res.status(400).json({message: "Category is required"});
    }

    if(!req.body.email){
        return res.status(400).json({message: "Email is required"});
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!emailRegex.test(req.body.email)){
        return res.status(400).json({message: "Email is invalid"});
    }

    const categoryList = ["Math", "English", "Biology"];
    if(!categoryList.includes(req.body.category)){
        return res.status(400).json({message: "Category must be one of: Math, English, Biology"});
    }

    if(req.body.content.length < 20 || req.body.content.length > 100){
        return res.status(400).json({message: "Content must be between 20 and 100 characters"});
    }
    
    next();
}

