import express from 'express';
import { getChatmessages, sendMessage, sseController, typingIndicator, markMessagesSeen } from '../controllers/messageController.js';
import {upload} from '../configs/multer.js';
import {protect} from '../middlewares/auth.js'

const messageRouter=express.Router();

messageRouter.get('/:userId',sseController);
messageRouter.post('/send',upload.single('image'),protect,sendMessage)
messageRouter.post('/get',protect,getChatmessages);
messageRouter.post('/typing',protect,typingIndicator);
messageRouter.post('/seen',protect,markMessagesSeen);

export default messageRouter;