import React, { use, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {dummyPostData,dummyUserData} from '../assets/assets.js'
import Loading from '../components/Loading.jsx'
import UserProfileInfo from '../components/UserProfileInfo.jsx'
import PostCard from '../components/PostCard.jsx'
import {Link} from 'react-router-dom'
import moment from 'moment'
import ProfileModel from '../components/ProfileModel.jsx'
import {useAuth} from '@clerk/clerk-react'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import api from '../api/axios.js'

const profile = () => {

  const currentUser=useSelector((state)=>state.user.value)

  const {getToken}=useAuth()  
  const {profileId}=useParams()
  const [user,setUser]=useState(null)
  const [post,setPost]=useState([])
  const [activeTab,setActiveTab]=useState('posts');
  const [showEdit,setShowEdit]=useState(false)

  const fetchUser = async (profileId)=>{
    const token =await getToken()
    console.log(token);
    try{
      const { data } =await api.post(`/api/user/profiles`,{profileId},{
        headers:{Authorization:`Bearer ${token}`}
      })
      
      if(data.success){
        setUser(data.profile);
        console.log(data.profile);
        setPost(data.posts)
        console.log(data.posts);
      }else{
        toast.error(data.message)
      }
    }catch(error){
      toast.error(data.message)
    }
  }

  useEffect(()=>{
   if(profileId){
    fetchUser(profileId)
   }else{
      fetchUser(currentUser._id)
   }
  },[profileId,currentUser])

  return user ? (
    <div className='relative h-full overflow-y-scroll bg-gray-50 p-6'>
      <div className='max-w-3xl mx-auto'>

        {/* Profile card */}
        <div className='bg-white rounded-2xl shadow overflow-hidden'>


        {/* Cover Photo */}
        <div className='h-40 md:h-56 bg-gradient-to-r from-purple-200 via-indigo-200 to-pink-200'>
        {user.cover_photo && <img src={user.cover_photo} className='w-full h-full object-cover'/>}
        </div>
        
        {/* User Info */}
        <UserProfileInfo user={user} posts={post} profileId={profileId} setShowEdit={setShowEdit} />
        </div>

        {/* Tabs */}
        <div className='mt-6'>
            <div className='bg-white rounded-xl shadow p-1 flex max-w-md mx-auto'>
                {["posts", "media", "likes"].map((tab)=>(
                  <button onClick={()=>setActiveTab(tab)} key={tab} className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${activeTab === tab ? "bg-pink-600 text-white" : "text-gray-600 hover:text-gray-900"}`}>
                    {tab.charAt(0).toUpperCase()+tab.slice(1)}
                  </button>
                ))}
            </div>

            {/* posts */}
        {
          activeTab === 'posts' && (
            <div>
              {post.map((post)=> <PostCard key={post._id} post={post}/> )}
            </div>
          )
        }

        {/* media */}
        {
          activeTab === 'media' && (
            <div className='flex flex-wrap mt-6 max-w-6xl'>
              {
                post.filter((post)=>post.image_urls.length>=0).map((post)=>(
                  <>
                  {post.image_urls.map((image,index)=>(
                    <Link target='_blank' to={image} key={index} className='relative group'>
                      <img src={image} alt="" key={index} className='w-64 aspect-video object-cover '/>
                      <p className='absolute bottom-0 right-0 text-xs p-1 px-3 backdrop-blur-xl text-white opacity-0 group-hover:opacity-100 transition duration-300'>Posted {moment(post.createdAt).fromNow()}</p>
                    </Link>
                  ))}
                  </>
                ))
              }
            </div>
          )
        }

        </div>

        
      </div>
      {/* Edit Profile model*/}
        {
          showEdit && <ProfileModel setShowEdit={setShowEdit}/>
        }
    </div>
  ) : (<Loading/>)
}

export default profile