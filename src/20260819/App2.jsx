import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App2 = () => {

  /*
  Axios 라이브러리
  ctrl + c / npm install axios >> 라이브러리 설치(터미널)
  : Fetch보다 간결하고 기능이 풍부한 http클라이언트
  : json 변환을 자동으로 처리하므로 코드가 간결
  */

  const [data, setData] = useState([]);
  const fetchPost = async()=>{
    try{
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        console.log(response);

        setData(response.data);
    }catch{

    }
  }

  useEffect(()=>{
    fetchPost();
  },[])
  
    return (
    <>
      {
      data.map((datas)=>(
        <div key={datas.id}>
            <h2>{datas.title}</h2>
            <p>{datas.body}</p>
        </div>
      ))
      }
    </>
  )
}

export default App2
