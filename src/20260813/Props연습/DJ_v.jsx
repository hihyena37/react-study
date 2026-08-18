import React from 'react'

// 배열
let stations = [
    {id:1, img:"/img/Props_img2/b1.png", title:"b1"},
    {id:2, img:"/img/Props_img2/b2.png", title:"b2"},
    {id:3, img:"/img/Props_img2/b3.png", title:"b3"},
    {id:4, img:"/img/Props_img2/b4.png", title:"b4"},
    {id:5, img:"/img/Props_img2/b5.png", title:"b5"},
    {id:6, img:"/img/Props_img2/b6.png", title:"b6"},
    {id:7, img:"/img/Props_img2/b7.png", title:"b7"},
    {id:8, img:"/img/Props_img2/b8.png", title:"b8"},
    {id:9, img:"/img/Props_img2/b9.png", title:"b9"},
    {id:10, img:"/img/Props_img2/b10.png", title:"b10"},
    {id:11, img:"/img/Props_img2/b11.png", title:"b11"},
    {id:12, img:"/img/Props_img2/b12.png", title:"b12"},
    {id:13, img:"/img/Props_img2/b13.png", title:"b13"},
    {id:14, img:"/img/Props_img2/b14.png", title:"b14"},
]

const DJ_v = () => {
  return (
    <section id='dj'>
      <div className="dj_i">
        <div className="head">
            <h2>DJ 스테이션</h2>
            <button className='thema' type='button'><i class="bi bi-magic"></i>테마</button>
        </div>

        <div className="main">
            <h3>느낌별 스테이션</h3>
            <div className="allbox">
                {stations.map((station)=>(
                    <Box key={station.id} station={station} />
                ))}
            </div>
        </div>
      </div>
    </section>
  )
}

const Box = ({station}) => {
    return(
        <a href='#' className="box">
            <div className="imgbox">
                <img src={station.img} alt={station.title} />
            </div>
        </a>
    );
}

export default DJ_v
