import React, { useEffect, useState } from "react";
import axios from "axios";
import "./news.css";

const News = () => {
  const [post, setPost] = useState([]);

  // 로딩페이지
  const [loading, setLoading] = useState(true);
  // 에러페이지
  const [error, setError] = useState(null);
  // 다음 페이지 토큰
  const [nextPage, setNextPage] = useState(null);
  // 현재 페이지 토큰
  const [currentPage, setCurrentPage] = useState(1);

  const apikey = "pub_694b012b559d4a958c1bf8dcac41bb71";

  const fetchPosts = async () => {
    try {
      // url 구성
      let url = `https://newsdata.io/api/1/latest?country=kr&apikey=${apikey}`;

      // 2개 페이지 이상일 때는 nextPage 토큰 추가
      if (currentPage > 1 && nextPage) {
        url += `&page=${nextPage}`;
      }
      const response = await axios.get(url);

      console.log(response.data.results);

      setPost(response.data.results);
      setNextPage(response.data.nextPage);

      console.log(response);

    } catch (error) {
      console.error("error", error);
      setError("데이터를 불러오는데 실패했습니다.");
    } finally {
      // api 데이터 전송작업이 완료가 되었을때
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [currentPage]);
  // currentPage가 변경될때마다 데이터 가져오기

  // 다음 페이지
  let handleNextPage = () => {
    if (nextPage) {
      // nextPage 토큰이 있을때만 이동
      setCurrentPage((prev) => prev + 1);
      // 페이지 상단으로 스크롤
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // 이전 페이지
  let handlePrevtPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // 로딩중 일때
  if (loading) {
    return <h3>뉴스데이터를 불러오는 중입니다.</h3>;
  }

  // 에러가 발생했을때
  if (error) {
    return <h3>{error}</h3>;
  }

  return (
    <>
      {console.log(post)}

      <h2>뉴스목록</h2>

      <div className="allbox">
        {post.map((posts) => (
          <div key={posts.article_id} className="box">
            <div className="imgbox">
              <img src={posts.image_url} alt={posts.title} />
            </div>
            <h3>{posts.title}</h3>
            <p>기사내용 : {posts.description}</p>
            <p>기사날짜 : {posts.pubDate}</p>
            <a href={posts.link} target="_blank">
              기사보러가기
            </a>
          </div>
        ))}
      </div>

      <div className="btnbox">
        <button
          type="button"
          onClick={handlePrevtPage}
          disabled={currentPage === 1}
        >이전
        </button>
        <span>페이지 : {currentPage}</span>
        <button type="button" onClick={handleNextPage} disabled={!nextPage}>
          다음
        </button>
      </div>
    </>
  );
};

export default News;
