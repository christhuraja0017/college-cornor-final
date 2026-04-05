import React, { useEffect, useState, useRef, useCallback } from 'react'
import { ImageIcon, SendHorizonal, CheckCheck, Check } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useAuth, useUser } from '@clerk/clerk-react';
import api from '../api/axios.js';
import { addMessages, fetchMessages, resetMessages } from '../features/messages/messagesSlice.js';
import toast from 'react-hot-toast'

const Chatbox = () => {
  const { messages } = useSelector((state) => state.messages);
  const { userId } = useParams()
  const { getToken } = useAuth()
  const { user: clerkUser } = useUser()
  const dispatch = useDispatch()
  const onlineUsers = useSelector((state) => state.presence.onlineUsers)

  const [text, setText] = useState('')
  const [image, setImage] = useState(null)
  const [chatUser, setChatUser] = useState(null)
  const [isTyping, setIsTyping] = useState(false)      // other person typing
  const [seenByOther, setSeenByOther] = useState(false) // our msgs seen
  const messagesEndRef = useRef(null)
  const typingTimeoutRef = useRef(null)

  const connections = useSelector((state) => state.connections.connection)
  const isOnline = onlineUsers.includes(userId)

  // ── Fetch messages ───────────────────────────────────────────────
  const fetchUserMessages = useCallback(async () => {
    try {
      const token = await getToken()
      dispatch(fetchMessages({ token, userId }))
      // Mark their messages as seen when we open the chat
      await api.post('/api/message/seen', { from_user_id: userId }, {
        headers: { Authorization: `Bearer ${token}` }
      })
    } catch (error) {
      toast.error(error.message)
    }
  }, [getToken, dispatch, userId])

  // ── Listen for SSE typing + seen events ─────────────────────────
  useEffect(() => {
    const handleSSE = (event) => {
      try {
        const data = JSON.parse(event.data)
        if (data.type === 'typing' && data.from_user_id === userId) {
          setIsTyping(data.isTyping)
        }
        if (data.type === 'messages_seen' && data.by_user_id === userId) {
          setSeenByOther(true)
        }
      } catch {}
    }
    // Attach to the existing EventSource opened in App.jsx via a custom event bridge
    window.addEventListener('sse_message', handleSSE)
    return () => window.removeEventListener('sse_message', handleSSE)
  }, [userId])

  // ── Send typing signal ───────────────────────────────────────────
  const handleTyping = async (e) => {
    setText(e.target.value)
    try {
      const token = await getToken()
      // Send isTyping: true immediately
      await api.post('/api/message/typing', { to_user_id: userId, isTyping: true }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      // Debounce: send isTyping: false after 1.5s of no typing
      clearTimeout(typingTimeoutRef.current)
      typingTimeoutRef.current = setTimeout(async () => {
        await api.post('/api/message/typing', { to_user_id: userId, isTyping: false }, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }, 1500)
    } catch {}
  }

  // ── Send message ─────────────────────────────────────────────────
  const sendMessage = async () => {
    try {
      if (!text && !image) return;
      // Stop typing indicator before sending
      clearTimeout(typingTimeoutRef.current)
      const token = await getToken()
      await api.post('/api/message/typing', { to_user_id: userId, isTyping: false }, {
        headers: { Authorization: `Bearer ${token}` }
      })

      const formData = new FormData();
      formData.append('to_user_id', userId)
      formData.append('text', text)
      image && formData.append('image', image)

      const { data } = await api.post('/api/message/send', formData, {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (data.success) {
        setText('')
        setImage(null)
        setSeenByOther(false)
        dispatch(addMessages(data.message))
      } else {
        throw new Error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (connections.length > 0) {
      const found = connections.find(c => c._id === userId)
      setChatUser(found)
    }
  }, [connections, userId])

  useEffect(() => {
    fetchUserMessages()
    return () => { dispatch(resetMessages()) }
  }, [userId])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sortedMessages = [...messages].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))

  return chatUser && (
    <div className='flex flex-col h-screen'>

      {/* ── Header ── */}
      <div className='flex items-center gap-3 p-3 md:px-10 bg-white border-b border-gray-200 shadow-sm'>
        <div className='relative'>
          <img src={chatUser.profile_picture} alt="" className='size-10 rounded-full' />
          {isOnline && (
            <span className='absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full' />
          )}
        </div>
        <div>
          <p className='font-semibold text-slate-800'>{chatUser.full_name}</p>
          <p className='text-xs text-gray-500'>
            {isOnline ? (
              <span className='text-green-500 font-medium'>● Online</span>
            ) : (
              `@${chatUser.username}`
            )}
          </p>
        </div>
      </div>

      {/* ── Messages ── */}
      <div className='p-5 md:px-10 h-full overflow-y-scroll'>
        <div className='space-y-3 max-w-4xl mx-auto'>
          {sortedMessages.map((message, index) => {
            const isMine = message.to_user_id === userId
            const isLast = index === sortedMessages.length - 1
            return (
              <div key={index} className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
                <div className={`p-2.5 text-sm max-w-sm rounded-2xl shadow-sm
                  ${isMine
                    ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-br-none'
                    : 'bg-white text-slate-700 rounded-bl-none'
                  }`}>
                  {message.message_type === 'image' && (
                    <img src={message.media_url} className='w-full max-w-sm rounded-lg mb-1' alt="" />
                  )}
                  {message.text && <p>{message.text}</p>}
                </div>
                {/* Read receipt on last sent message */}
                {isMine && isLast && (
                  <div className='flex items-center gap-1 mt-0.5 text-xs text-gray-400'>
                    {seenByOther || message.seen
                      ? <><CheckCheck className='w-3.5 h-3.5 text-purple-500' /><span className='text-purple-500'>Seen</span></>
                      : <><Check className='w-3.5 h-3.5' /><span>Sent</span></>
                    }
                  </div>
                )}
              </div>
            )
          })}

          {/* Typing indicator */}
          {isTyping && (
            <div className='flex items-end gap-2'>
              <img src={chatUser.profile_picture} alt="" className='w-6 h-6 rounded-full' />
              <div className='bg-white rounded-2xl rounded-bl-none px-4 py-2.5 shadow-sm flex gap-1 items-center'>
                <span className='w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce' style={{ animationDelay: '0ms' }} />
                <span className='w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce' style={{ animationDelay: '150ms' }} />
                <span className='w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce' style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* ── Input ── */}
      <div className='px-4 pb-4'>
        <div className='flex items-center gap-3 pl-5 p-1.5 bg-white w-full max-w-xl mx-auto border border-gray-200 shadow rounded-full'>
          <input
            type="text"
            className='flex-1 outline-none text-slate-700 text-sm'
            placeholder='Type a message.....'
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            onChange={handleTyping}
            value={text}
          />
          <label htmlFor="image" className='cursor-pointer'>
            {image
              ? <img src={URL.createObjectURL(image)} className='h-8 rounded' alt="" />
              : <ImageIcon className='size-7 text-gray-400' />
            }
            <input type="file" id='image' accept='image/*' hidden onChange={(e) => setImage(e.target.files[0])} />
          </label>
          <button
            onClick={sendMessage}
            className='bg-gradient-to-br from-purple-500 to-pink-600 hover:from-purple-700 hover:to-pink-800 active:scale-95 cursor-pointer text-white p-2 rounded-full'
          >
            <SendHorizonal size={18} />
          </button>
        </div>
      </div>

    </div>
  )
}

export default Chatbox
