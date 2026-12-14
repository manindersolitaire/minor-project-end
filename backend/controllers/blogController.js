import fs from 'fs'
import imagekit from '../config/imageKit.js'
import Blog from '../models/Blog.js'
export const addBlog = async (req, res) => {
    try{
        const { title, subtitle, description, category, isPublished } = JSON.parse(req.body.blog)
        const imageFile = req.file
        if(!title || !subtitle || !description || !category || !imageFile){
            return res.status(400).json({ message: 'All fields are required' })
        }
        const fileBuffer = fs.readFileSync(imageFile.path)
        const response = await imagekit.upload({
            file : fileBuffer,
            fileName : imageFile.originalname,
            folder : "/blogs"
        })
        const optimizedImageUrl =  imagekit.url({
            path : response.filePath,
            transformation : [
                {quality : "auto"},
                {format : "webp"},
                {height : "1280"},
            ]
        })
        const image = optimizedImageUrl

        await Blog.create({ title, subtitle, description, category, image, isPublished })
        res.status(201).json({ message: 'Blog added successfully' })

    }
    catch(error){
        console.error('Error occurred while adding blog:', error)
        res.status(500).json({ message: 'Internal server error' })
    }
}