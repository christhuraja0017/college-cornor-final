import React, { useState, useRef, useEffect } from 'react'
import { Bell, MessageCircle, Heart, UserPlus, UserCheck, X } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { markAllRead, clearNotifications } from '../features/notifications/notificationsSlice.js'
import { useNavigate } from 'react-router-dom'
import moment from 'moment'

const iconMap = {
  message:            <MessageCircle className='w-4 h-4 text-purple-500' />,
  like:               <Heart className='w-4 h-4 text-red-500' />,
  comment:            <MessageCircle className='w-4 h-4 text-blue-500' />,
  connection_request: <UserPlus className='w-4 h-4 text-orange-500' />,
  connection_accepted:<UserCheck className='w-4 h-4 text-green-500' />,
}

const NotificationCenter = () => {
  const [open, setOpen] = useState(false)
  const { items, unreadCount } = useSelector((state) => state.notifications)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const ref = useRef(null)

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleOpen = () => {
    setOpen(prev => !prev)
    if (!open && unreadCount > 0) dispatch(markAllRead())
  }

  const handleClick = (item) => {
    setOpen(false)
    if (item.type === 'message' && item.from?._id) navigate(`/messages/${item.from._id}`)
    if (item.type === 'connection_request' || item.type === 'connection_accepted') navigate('/connections')
  }

  return (
    <div ref={ref} className='relative'>
      {/* Bell */}
      <button
        onClick={handleOpen}
        className='relative p-2 rounded-full hover:bg-gray-100 transition cursor-pointer'
      >
        <Bell className='w-5 h-5 text-gray-600' />
        {unreadCount > 0 && (
          <span className='absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1'>
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div className='absolute right-0 top-10 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden'>
          {/* Header */}
          <div className='flex items-center justify-between px-4 py-3 border-b border-gray-100'>
            <h3 className='font-semibold text-slate-800 text-sm'>Notifications</h3>
            <div className='flex gap-2'>
              {items.length > 0 && (
                <button
                  onClick={() => dispatch(clearNotifications())}
                  className='text-xs text-gray-400 hover:text-red-400 transition'
                >
                  Clear all
                </button>
              )}
              <button onClick={() => setOpen(false)}>
                <X className='w-4 h-4 text-gray-400 hover:text-gray-600' />
              </button>
            </div>
          </div>

          {/* List */}
          <div className='max-h-80 overflow-y-auto'>
            {items.length === 0 ? (
              <div className='px-4 py-8 text-center text-sm text-gray-400'>
                No notifications yet
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleClick(item)}
                  className={`flex items-start gap-3 px-4 py-3 hover:bg-slate-50 cursor-pointer transition border-b border-gray-50 last:border-0
                    ${!item.read ? 'bg-purple-50' : ''}`}
                >
                  <div className='mt-0.5 p-1.5 bg-white rounded-full shadow-sm border border-gray-100'>
                    {iconMap[item.type] || <Bell className='w-4 h-4 text-gray-400' />}
                  </div>
                  <div className='flex-1 min-w-0'>
                    {item.from?.full_name && (
                      <p className='text-xs font-semibold text-slate-700'>{item.from.full_name}</p>
                    )}
                    <p className='text-xs text-slate-600 truncate'>{item.text}</p>
                    <p className='text-[10px] text-gray-400 mt-0.5'>{moment(item.timestamp).fromNow()}</p>
                  </div>
                  {!item.read && (
                    <span className='mt-1.5 w-2 h-2 bg-purple-500 rounded-full flex-shrink-0' />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default NotificationCenter
