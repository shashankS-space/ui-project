import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-2/3 shrink-0 flex flex-nowrap gap-5 p-4 overflow-x-auto'>
      {props.users.map((elem, idx)=>{
        return <RightCard key={idx}id={idx}img={elem.img} tag={elem.tag}/>;
      })}
    </div>
  )
}

export default RightContent
