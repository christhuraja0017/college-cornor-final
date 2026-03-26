import React from 'react'
import { EyeIcon, MessageSquare } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Messages = () => {
  const { connection } = useSelector((state) => state.connections)
  const onlineUsers = useSelector((state) => state.presence.onlineUsers)
  const navigate = useNavigate()

  return (
    <div className='min-h-screen relative bg-slate-50'>
      <div className='max-w-6xl mx-auto p-6'>

        {/* Title */}
        <div className='mb-8'>
          <h1 className='text-3xl font-bold text-slate-900 mb-2'>Messages</h1>
          <p className='text-slate-600'>Talk to your friends and classmates</p>
        </div>

        {/* Connected users */}
        <div className='flex flex-col gap-3'>
          {connection.map((user) => {
            const isOnline = onlineUsers.includes(user._id)
            return (
              <div key={user._id} className='max-w-xl flex gap-5 p-5 bg-white shadow rounded-xl hover:shadow-md transition'>
                {/* Avatar with online dot */}
                <div className='relative flex-shrink-0'>
                  <img src={user.profile_picture} className='rounded-full size-12' />
                  {isOnline && (
                    <span className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full' />
                  )}
                </div>

                <div className='flex-1 min-w-0'>
                  <div className='flex items-center gap-2'>
                    <p className='font-semibold text-slate-700'>{user.full_name}</p>
                    {isOnline && (
                      <span className='text-[10px] text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full font-medium'>Online</span>
                    )}
                  </div>
                  <p className='text-slate-500 text-sm'>@{user.username}</p>
                  <p className='text-sm text-gray-500 truncate'>{user.bio}</p>
                </div>

                <div className='flex flex-col gap-2 mt-1'>
                  <button
                    onClick={() => navigate(`/messages/${user._id}`)}
                    className='size-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white active:scale-95 transition cursor-pointer'
                  >
                    <MessageSquare className='w-4 h-4' />
                  </button>
                  <button
                    onClick={() => navigate(`/profile/${user._id}`)}
                    className='size-10 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 active:scale-95 transition cursor-pointer'
                  >
                    <EyeIcon className='w-4 h-4' />
                  </button>
                </div>
              </div>
            )
          })}

          {connection.length === 0 && (
            <div className='text-center text-gray-400 py-16'>
              <MessageSquare className='w-12 h-12 mx-auto mb-3 opacity-30' />
              <p>No connections yet. Connect with people to start messaging.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Messages
