import React from 'react'
import { FaRegTrashCan ,FaCheckDouble } from "react-icons/fa6";
import { FaUndo } from 'react-icons/fa';


function ListItem({id,done,title , delHandler ,doneHandler}) {
  return (

      <li className={`list-group-item d-flex justify-content-between ${done ? 'bg-success' : ''}`}>
          {done ? <del>{title}</del> : title }
          <div>
            <button className='btn btn-small bg-danger text-white ms-2' onClick={()=>delHandler(id)}><FaRegTrashCan /></button>
            <button className={`btn btn-small  text-white ms-2 ${done ? 'bg-warning' : 'bg-success'}`} onClick={()=>doneHandler(id)}>
             {
               done ? <FaUndo /> : <FaCheckDouble/>
             }
              </button>
          </div>
        </li>
    
  )
}

export default ListItem
