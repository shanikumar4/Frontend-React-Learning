import React from 'react'
import 'remixicon/fonts/remixicon.css'
import { RightCard } from './RightCard'

export const RightContent = (props) => {
  
  return (
    <div id='right' className='h-full flex rounded-4xl flex-nowrap gap-10 overflow-x-auto p-6 w-2/3 '>
        {props.users.map((user, idx) => {
            return <RightCard key={idx} id={idx} img={user.img} tag= {user.tag} color={user.color}/>
        })
        }
    </div>
  )
}
