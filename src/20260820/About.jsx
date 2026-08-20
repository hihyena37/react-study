import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const navigate = useNavigate();
  return (
    <div>
      <h1>About 페이지 입니다</h1>
      <button type='button' onClick={()=>navigate(-1)}>뒤로가기</button>
    </div>
  )
}

export default About
