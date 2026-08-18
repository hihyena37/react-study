import React from "react";

// 한번에 가져오려면 (Props)
// 1. 기본값
// const About = (Props) => {

//     // console.log(Props)

//   return (
//     <>
//       <h1>About페이지</h1>
//       <h3>{Props.name}</h3>
//       <p>{Props.age}</p>
//     </>
//   );
// };

// 따로 가져오려면 ({ , }) 처리.
// 2. 객체, 배열
// const About = ({ user, array }) => {
//   console.log(user, array);

//   return (
//     <>
//       <h1>About페이지</h1>
//       <h3>이름 : {user.name}</h3>
//       <p>나이 : {user.age}</p>
//       <p>{array}</p>
//     </>
//   );
// };

// 3. 함수전달
// const About = ({clickEvent}) => {

//     console.log(clickEvent)

//     return(
//         <>
//       <h1>About페이지</h1>
//       <button type="button" onClick={clickEvent}>클릭</button>
//         </>
//     );
// }

// Props 기본값 설정
// const About = ({ name="김태완", age }) => {
//   console.log(name, age);

//   return (
//     <>
//       <h1>About페이지</h1>
//       <h3>이름 : {name}</h3>
//       <p>나이 : {age}</p>
//     </>
//   );
// };

// 객체 동적 생성
const About = ({ people }) => {
    
  console.log(people);

  return (
    <>
      <h1>About페이지</h1>
      <div className="allbox">
        {/* .map() 사용 */}

        {
        people.map((person) => (
          // 반복문 사용시 반드시 고유한 'key' 값이 필요함
          <div className="box" key={person.id}>
            <h2>이름 : {person.name}</h2>
            <p>나이 : {person.age}</p>
            <p>직업 : {person.role}</p>
            <hr />
          </div>
        ))
        }
      </div>
    </>
  );
};

export default About;
