import Post from '../models/post.js';

export const createPost = async (req, res) => {
    try{
        const {content} = req.body;
        if(!content) {
            return res.status(400).json({message: 'Content is required'});
        }
        const newPost = new Post({
            userId: req.user._id,
            content: content
        });
        await newPost.save();

        res.status(201).json({message:'Post created successfully', data: newPost});
    }catch (error) {
        res.status(500).json({message:'Error creating post', error:error.message});
    }
};

export const updatePost = async (req,res) => {
    try{
        const {id} = req.params;
        const {content} = req.body;
        
        if(!content){
            return res.status(400).json({message:'Content is required to update'});
        }

        const existingPost = await Post.findById(id);
        if (!existingPost) {
            return res.status(404).json({message: 'Post not found'});
        }
        if (existingPost.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({message:'Forbidden: You are not authorized to update'});
        }

        existingPost.content= content;
        await existingPost.save();
        
        res.status(200).json({message:'Post update succesfully', data:existingPost});
    }catch ( error ){
        res.status(500).json({message: 'Error updating post', error:error.message});
    }
};