import fs from 'fs';
import imagekit from '../configs/imagekit.js';
import Message from '../models/Message.js';

//Create an empty object to store SS Event connections
const connections ={};

// Track online users: userId -> timestamp
const onlineUsers = new Set();

// Helper: broadcast an SSE event to a specific user
export const sendSSEToUser = (userId, payload) => {
    if (connections[userId]) {
        connections[userId].write(`data: ${JSON.stringify(payload)}\n\n`);
    }
};

// Helper: get online users list
export const getOnlineUsers = () => [...onlineUsers];

//Controller function for the SSE endpoint
export const sseController = (req,res)=>{
    const {userId} =req.params
    console.log('new client connected :',userId);

    //set SSE(Server Side Events) headers
    res.setHeader('Content-Type','text/event-stream');
    res.setHeader('Cache-Control','no-cache');
    res.setHeader('Connection','keep-alive');
    res.setHeader('Access-Control-Allow-origin','*');

    //Add the client's response object to the connections object
    connections[userId]=res;

    // Mark user as online and broadcast to all connected users
    onlineUsers.add(userId);
    Object.keys(connections).forEach(uid => {
        if(uid !== userId) {
            sendSSEToUser(uid, { type: 'presence', userId, status: 'online' });
        }
    });

    //Send an initial event with current online users list
    res.write(`data: ${JSON.stringify({ type: 'connected', message: 'connected to SSE stream', onlineUsers: getOnlineUsers() })}\n\n`);

    //Handle client disconnection
    req.on('close',()=>{
        //Remove the client's response object from the connections object
        delete connections[userId];
        onlineUsers.delete(userId);
        console.log('Client disConnected:', userId);

        // Broadcast offline status to all remaining connected users
        Object.keys(connections).forEach(uid => {
            sendSSEToUser(uid, { type: 'presence', userId, status: 'offline' });
        });
    });
}

//Send Message
export const sendMessage =async (req,res)=>{
    try{
        const {userId}=req.auth();
        const {to_user_id,text} = req.body;
        const image =req.file;

        let media_url = '';
        let message_type =image?'image':'text';

        if(message_type === 'image'){
            const fileBuffer = fs.readFileSync(image.path);
            const response =await imagekit.upload({
                file:fileBuffer,
                fileName:image.originalname,
            });

            media_url = imagekit.url({
                path:response.filePath,
                transformation:[
                    {quality:'auto'},
                    {format:'webp'},
                    {width:'1280'}
                ]
            })
        }

        const message =await Message.create({
            from_user_id:userId,
            to_user_id,
            text,
            message_type,
            media_url
        })

        res.json({success:true,message});

        //Send message to to_user_id using SSE
        const messageWithUserData =await Message.findById(message._id).populate('from_user_id');

        if(connections[to_user_id]){
            sendSSEToUser(to_user_id, { type: 'message', ...messageWithUserData.toObject() });
        }

        // Also notify sender so they can update read status live
        if(connections[userId]){
            sendSSEToUser(userId, { type: 'message_sent', messageId: message._id });
        }

    }catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}

// Typing indicator
export const typingIndicator = (req, res) => {
    try {
        const { userId } = req.auth();
        const { to_user_id, isTyping } = req.body;

        if(connections[to_user_id]){
            sendSSEToUser(to_user_id, { type: 'typing', from_user_id: userId, isTyping });
        }

        res.json({ success: true });
    } catch(err) {
        res.json({ success: false, message: err.message });
    }
}

// Mark messages as seen and notify sender via SSE
export const markMessagesSeen = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { from_user_id } = req.body;

        await Message.updateMany(
            { from_user_id, to_user_id: userId, seen: false },
            { seen: true }
        );

        // Notify the sender that their messages were seen
        if(connections[from_user_id]){
            sendSSEToUser(from_user_id, { type: 'messages_seen', by_user_id: userId });
        }

        res.json({ success: true });
    } catch(err) {
        res.json({ success: false, message: err.message });
    }
}

//Get chat Message
export const getChatmessages =async (req,res)=>{
    try{
        const {userId}=req.auth();
        const {to_user_id}=req.body;

        const messages =await Message.find({
            $or:[
                {from_user_id:userId,to_user_id},
                {from_user_id:to_user_id, to_user_id:userId}
            ]
        }).sort({createdAt:1})

        console.log(messages);
        //mark messages as seen
        await Message.updateMany({from_user_id:to_user_id, to_user_id:userId },{seen:true})

        res.json({success:true,messages});
    }catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}

export const getUserRecentMessages =async(req,res)=>{
    try {
        const{userId}=req.auth();
        const messages =await Message.find({to_user_id:userId}).populate('from_user_id to_user_id').sort({created_at:-1});

        res.json({success:true,messages});
    } catch (err) {
        res.json({success:false,message:err.message});
    }
}