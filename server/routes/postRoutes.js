import express from 'express';
import {upload} from '../configs/multer.js'
import {protect} from '../middlewares/auth.js'
import { addPost, getFeedPost, likePost, addComment, getComments } from '../controllers/postController.js';

const postRouter =express.Router();

postRouter.post('/add',upload.array('images',4),protect,addPost)
postRouter.get('/feed',protect,getFeedPost)
postRouter.post('/like',protect,likePost);
postRouter.post('/comment',protect,addComment);
postRouter.post('/comments',protect,getComments);

export default postRouter