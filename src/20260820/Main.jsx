import React from 'react'
import { useNavigate } from 'react-router-dom'

const Main = () => {
    const navigate = useNavigate(); // 훅 호출
    const move = ()=>{
        navigate('/About') // navigate("경로")
    }
  return (
    <div>
      <h1>메인페이지 입니다</h1>

      <button type='button' onClick={move}>어바웃으로 이동</button>
    </div>
  )
}

export default Main
