import React, { useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Login from './pages/login.jsx';
import Feed from './pages/feed.jsx';
import Messages from './pages/messages.jsx';
import Chatbox from './pages/chatbox.jsx';
import Connections from './pages/connection.jsx';
import Discover from './pages/discover.jsx';
import Profile from './pages/profile.jsx';
import CreatePost from './pages/createPost.jsx';
import { useUser, useAuth } from '@clerk/clerk-react'
import Layout from './pages/layout.jsx';
import toast, { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchUser } from './features/user/userSlice.js';
import { fetchConnections } from './features/connections/connectionSlice.js';
import { addMessages } from './features/messages/messagesSlice.js';
import { setOnlineUsers, userCameOnline, userWentOffline } from './features/presence/presenceSlice.js';
import { addNotification } from './features/notifications/notificationsSlice.js';
import Notification from './components/Notification.jsx';

const App = () => {
  const { user } = useUser()
  const { getToken } = useAuth()
  const { pathname } = useLocation()
  const dispatch = useDispatch()
  const pathnameRef = useRef(pathname)

  useEffect(() => {
    const fetchData = async () => {
      if (user) {
        const token = await getToken()
        dispatch(fetchUser(token))
        dispatch(fetchConnections(token))
      }
    }
    fetchData()
  }, [user, getToken, dispatch])

  useEffect(() => {
    pathnameRef.current = pathname
  }, [pathname])

  useEffect(() => {
    if (user) {
      const eventSource = new EventSource(import.meta.env.VITE_BASEURL + '/api/message/' + user.id);

      eventSource.onmessage = async (event) => {
        const data = JSON.parse(event.data)

        switch (data.type) {

          case 'connected':
            dispatch(setOnlineUsers(data.onlineUsers || []))
            break

          case 'message':
            if (pathnameRef.current === ('/messages/' + data.from_user_id._id)) {
              dispatch(addMessages(data))
            } else {
              toast.custom((t) => (
                <Notification t={t} message={data} />
              ), { position: 'bottom-right' })
              dispatch(addNotification({
                id: data._id,
                type: 'message',
                text: data.text || 'Sent a photo',
                from: data.from_user_id,
                timestamp: new Date().toISOString(),
                read: false
              }))
            }
            break

          case 'presence':
            if (data.status === 'online') {
              dispatch(userCameOnline(data.userId))
            } else {
              dispatch(userWentOffline(data.userId))
            }
            break

          case 'post_like':
            dispatch(addNotification({
              id: `like-${data.postId}-${data.userId}-${Date.now()}`,
              type: 'like',
              text: 'Someone liked your post',
              postId: data.postId,
              timestamp: new Date().toISOString(),
              read: false
            }))
            break

          case 'post_comment':
            dispatch(addNotification({
              id: `comment-${data.postId}-${Date.now()}`,
              type: 'comment',
              text: `New comment: "${data.comment?.text?.slice(0, 40)}"`,
              from: data.comment?.user_id,
              postId: data.postId,
              timestamp: new Date().toISOString(),
              read: false
            }))
            toast('New comment on your post', { position: 'bottom-right' })
            break

          // ── Incoming connection request ────────────────────────────
          case 'connection_request':
            dispatch(addNotification({
              id: `conn-req-${data.from._id}-${Date.now()}`,
              type: 'connection_request',
              text: `${data.from.full_name} sent you a connection request`,
              from: data.from,
              timestamp: new Date().toISOString(),
              read: false
            }))
            toast(`👋 ${data.from.full_name} wants to connect!`, {
              position: 'bottom-right',
              duration: 5000
            })
            // Refresh connections so pending count updates live
            dispatch(fetchConnections(await getToken()))
            break

          // ── Connection request accepted ────────────────────────────
          case 'connection_accepted':
            dispatch(addNotification({
              id: `conn-accept-${data.by._id}-${Date.now()}`,
              type: 'connection_accepted',
              text: `${data.by.full_name} accepted your connection request`,
              from: data.by,
              timestamp: new Date().toISOString(),
              read: false
            }))
            toast(`🎉 ${data.by.full_name} accepted your request!`, {
              position: 'bottom-right',
              duration: 5000
            })
            // Refresh connections so the new connection appears live
            dispatch(fetchConnections(await getToken()))
            break

          default:
            break
        }
      }

      // Bridge all raw SSE events to window so Chatbox can listen
      eventSource.addEventListener('message', (e) => {
        window.dispatchEvent(new MessageEvent('sse_message', { data: e.data }))
      })

      eventSource.onerror = () => {
        console.warn('SSE connection error')
      }

      return () => {
        eventSource.close()
      }
    }
  }, [user, dispatch])

  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={!user ? <Login /> : <Layout />}>
          <Route index element={<Feed />} />
          <Route path='messages' element={<Messages />} />
          <Route path='messages/:userId' element={<Chatbox />} />
          <Route path='connections' element={<Connections />} />
          <Route path='discover' element={<Discover />} />
          <Route path='profile' element={<Profile />} />
          <Route path='profile/:profileId' element={<Profile />} />
          <Route path='create-post' element={<CreatePost />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
