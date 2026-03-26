import fs from 'fs';
import imagekit from '../configs/imagekit.js';
import Post from '../models/Post.js';
import User from '../models/User.js';
import Comment from '../models/Comment.js';
import { sendSSEToUser } from './messageController.js';

//Add post

export const addPost=async (req,res)=>{
    try{
        const {userId}=req.auth();
        const {content,post_type}=req.body;
        const images =req.files

        let image_urls =[]

        if(images.length){
            image_urls =await Promise.all(
                images.map(async(image)=>{
                    const fileBuffer = fs.readFileSync(image.path)

                    const response = await imagekit.upload({
                                    file: fileBuffer,
                                    fileName: image.originalname,
                                    folder:"posts"
                                })
                    
                                const url =imagekit.url({
                                    path:response.filePath,
                                    transformation:[
                                        {quality:'auto'},
                                        {format:'webp'},
                                        {width:'1280'}
                                    ]
                                })
                                return url
                })
            )
        }
        await Post.create({
            user:userId,
            content,
            image_urls,
            post_type
        })

        res.json({success:true,message:"Post creaated successfully"})
    }catch(err){
        console.log(err);
        res.json({success:false,message:err.message})
    }
    
}

//get posts
export const getFeedPost=async (req,res)=>{
    try{
        const {userId} =req.auth();
        const user= await User.findById(userId)

        //user connections and followings
        const userIds =[userId, ...user.connection, ...user.following];
        const posts = await Post.find({user:{$in:userIds}}).populate('user').sort({createdAt:-1})

        res.json({success:true,posts})
    }catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}

//Like post
export const likePost=async (req,res)=>{
    try{
        const {userId} =req.auth();
        const {postId} =req.body;

        const post=await Post.findById(postId);
        const liked = post.likes_count.includes(userId);

        if(liked){
            post.likes_count =post.likes_count.filter(user => user !== userId)
        }else{
            post.likes_count.push(userId)
        }
        await post.save();

        res.json({success:true, message: liked ? 'Post unliked' : 'Post liked', likes_count: post.likes_count});

        // Broadcast live like update to post author
        const postAuthorId = post.user.toString();
        if(postAuthorId !== userId){
            sendSSEToUser(postAuthorId, {
                type: 'post_like',
                postId,
                userId,
                liked: !liked,
                likes_count: post.likes_count
            });
        }

    }catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}

// Add comment
export const addComment = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { postId, text } = req.body;

        const comment = await Comment.create({
            post_id: postId,
            user_id: userId,
            text
        });

        const populated = await Comment.findById(comment._id).populate('user_id');

        res.json({ success: true, comment: populated });

        // Notify post author in real time
        const post = await Post.findById(postId);
        const postAuthorId = post.user.toString();
        if(postAuthorId !== userId){
            sendSSEToUser(postAuthorId, {
                type: 'post_comment',
                postId,
                comment: populated
            });
        }

    } catch(err) {
        console.log(err);
        res.json({ success: false, message: err.message });
    }
}

// Get comments for a post
export const getComments = async (req, res) => {
    try {
        const { postId } = req.body;
        const comments = await Comment.find({ post_id: postId })
            .populate('user_id')
            .sort({ createdAt: 1 });
        res.json({ success: true, comments });
    } catch(err) {
        res.json({ success: false, message: err.message });
    }
}