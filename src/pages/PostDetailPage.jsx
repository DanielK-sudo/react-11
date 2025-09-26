import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import useStore from "../store/store.jsx";

export default function PostDetailPage() {
  const { id } = useParams();
  const { postDetail, postDetailLoading, postDetailError, fetchPostDetail } =
    useStore((s) => ({
      postDetail: s.postDetail,
      postDetailLoading: s.postDetailLoading,
      postDetailError: s.postDetailError,
      fetchPostDetail: s.fetchPostDetail,
    }));

  useEffect(() => {
    fetchPostDetail(id);
  }, [fetchPostDetail, id]);

  if (postDetailLoading) return <div>Загрузка детали...</div>;
  if (postDetailError) return <div>Ошибка: {postDetailError}</div>;
  if (!postDetail) return <div>Нет данных</div>;

  return (
    <div>
      <h2>{postDetail.title}</h2>
      <p>{postDetail.body}</p>
    </div>
  );
}
