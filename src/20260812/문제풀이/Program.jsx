import React from 'react'

const Program = () => {
  return (
    <section id='program'>
      <div className="program_i">
        <h2>PROGRAM</h2>
        <div className="allbox">
            <Box />
            <Box />
            <Box />
            <Box />
            <Box />
            <Box />
            <Box />
            <Box />
        </div>
      </div>
    </section>
  )
}

const Box = () => {
    return(
        <div className="box">
            <div className="imgbox"></div>
            <div className="text">
                <h3>Title</h3>
                <h4>name
                    <span>2026년 y월 yy일 ~ y월 yy일</span>
                </h4>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam architecto aperiam aut quae a fugiat cum sunt sequi atque veniam dolore iure eos porro illo beatae distinctio, vero non facere.
                </p>
            </div>
        </div>
    );
}

export default Program
