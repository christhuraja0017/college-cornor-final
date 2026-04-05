import { BadgeCheck, Heart, MessageCircle, Send, X, ChevronUp } from 'lucide-react'
import { useState, useEffect } from 'react';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth, useUser } from '@clerk/clerk-react';
import api from '../api/axios.js';
import toast from 'react-hot-toast';

const PostCard = ({ post }) => {
  const postWithHashtags = post.content?.replace(/(#\w+)/g, '<span class="text-purple-600">$1</span>') || ''
  const [likes, setLikes] = useState(post.likes_count)
  const [showComments, setShowComments] = useState(false)
  const [comments, setComments] = useState([])
  const [commentText, setCommentText] = useState('')
  const [loadingComments, setLoadingComments] = useState(false)

  const currentUser = useSelector((state) => state.user.value)
  const { getToken } = useAuth()
  const navigate = useNavigate()

  // ── Listen for live like updates via SSE bridge ──────────────────
  useEffect(() => {
    const handler = (e) => {
      try {
        const data = JSON.parse(e.data)
        if (data.type === 'post_like' && data.postId === post._id) {
          setLikes(data.likes_count)
        }
      } catch {}
    }
    window.addEventListener('sse_message', handler)
    return () => window.removeEventListener('sse_message', handler)
  }, [post._id])

  // ── Like / unlike ────────────────────────────────────────────────
  const handleLike = async () => {
    try {
      const { data } = await api.post('/api/post/like', { postId: post._id }, {
        headers: { Authorization: `Bearer ${await getToken()}` }
      })
      if (data.success) {
        setLikes(data.likes_count)
      } else {
        toast(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  // ── Load comments ────────────────────────────────────────────────
  const loadComments = async () => {
    if (comments.length > 0) return; // already loaded
    try {
      setLoadingComments(true)
      const { data } = await api.post('/api/post/comments', { postId: post._id }, {
        headers: { Authorization: `Bearer ${await getToken()}` }
      })
      if (data.success) setComments(data.comments)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoadingComments(false)
    }
  }

  const toggleComments = () => {
    if (!showComments) loadComments()
    setShowComments(prev => !prev)
  }

  // ── Submit comment ───────────────────────────────────────────────
  const submitComment = async () => {
    if (!commentText.trim()) return;
    try {
      const { data } = await api.post('/api/post/comment', { postId: post._id, text: commentText }, {
        headers: { Authorization: `Bearer ${await getToken()}` }
      })
      if (data.success) {
        setComments(prev => [...prev, data.comment])
        setCommentText('')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const isLiked = currentUser && likes.includes(currentUser._id)

  return (
    <div className='bg-white rounded-xl shadow p-4 space-y-3 w-full max-w-2xl'>

      {/* ── User Info ── */}
      <div onClick={() => navigate('/profile/' + post.user._id)} className='inline-flex items-center gap-3 cursor-pointer'>
        <img src={post.user.profile_picture} alt="" className='w-10 h-10 rounded-full shadow' />
        <div>
          <div className='flex items-center space-x-1'>
            <span className='font-medium'>{post.user.full_name}</span>
            <BadgeCheck className='w-4 h-4 text-blue-500' />
          </div>
          <div className='text-gray-500 text-sm'>
            @{post.user.username} · {moment(post.createdAt).fromNow()}
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      {post.content && (
        <div className='text-gray-800 text-sm whitespace-pre-line' dangerouslySetInnerHTML={{ __html: postWithHashtags }} />
      )}

      {/* ── Images ── */}
      {post.image_urls?.length > 0 && (
        <div className='grid grid-cols-2 gap-2'>
          {post.image_urls.map((img, index) => (
            <img src={img} key={index} className={`w-full h-48 object-cover rounded-lg ${post.image_urls.length === 1 && 'col-span-2 h-auto'}`} />
          ))}
        </div>
      )}

      {/* ── Action Bar ── */}
      <div className='flex items-center gap-5 text-gray-500 text-sm pt-2 border-t border-gray-100'>

        {/* Like */}
        <button
          onClick={handleLike}
          className={`flex items-center gap-1.5 transition active:scale-95 cursor-pointer ${isLiked ? 'text-red-500' : 'hover:text-red-400'}`}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500' : ''}`} />
          <span className='font-medium'>{likes.length}</span>
        </button>

        {/* Comment toggle */}
        <button
          onClick={toggleComments}
          className={`flex items-center gap-1.5 transition cursor-pointer ${showComments ? 'text-purple-500' : 'hover:text-purple-400'}`}
        >
          {showComments ? <ChevronUp className='w-4 h-4' /> : <MessageCircle className='w-4 h-4' />}
          <span className='font-medium'>{comments.length || ''}</span>
          <span>{showComments ? 'Hide' : 'Comment'}</span>
        </button>

      </div>

      {/* ── Comments Section ── */}
      {showComments && (
        <div className='space-y-3 pt-1'>

          {/* Existing comments */}
          {loadingComments ? (
            <p className='text-xs text-gray-400 text-center py-2'>Loading comments...</p>
          ) : (
            comments.map((c, i) => (
              <div key={i} className='flex gap-2.5 items-start'>
                <img
                  src={c.user_id?.profile_picture}
                  alt=""
                  className='w-7 h-7 rounded-full flex-shrink-0 cursor-pointer'
                  onClick={() => navigate('/profile/' + c.user_id?._id)}
                />
                <div className='bg-slate-50 rounded-xl rounded-tl-none px-3 py-2 text-sm flex-1'>
                  <p className='font-semibold text-slate-700 text-xs'>{c.user_id?.full_name}</p>
                  <p className='text-slate-600'>{c.text}</p>
                  <p className='text-[10px] text-gray-400 mt-0.5'>{moment(c.createdAt).fromNow()}</p>
                </div>
              </div>
            ))
          )}

          {comments.length === 0 && !loadingComments && (
            <p className='text-xs text-gray-400 text-center'>No comments yet. Be the first!</p>
          )}

          {/* New comment input */}
          <div className='flex gap-2 items-center mt-2'>
            {currentUser && (
              <img src={currentUser.profile_picture} alt="" className='w-7 h-7 rounded-full flex-shrink-0' />
            )}
            <div className='flex-1 flex items-center gap-2 bg-slate-50 border border-gray-200 rounded-full px-3 py-1.5'>
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submitComment()}
                placeholder='Write a comment...'
                className='flex-1 bg-transparent outline-none text-sm text-slate-700 placeholder-gray-400'
              />
              <button
                onClick={submitComment}
                disabled={!commentText.trim()}
                className='text-purple-500 hover:text-purple-700 disabled:opacity-30 transition cursor-pointer'
              >
                <Send className='w-4 h-4' />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default PostCard
