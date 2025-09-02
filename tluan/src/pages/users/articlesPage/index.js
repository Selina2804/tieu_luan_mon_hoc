import React, { useState, useEffect } from "react";
import "./style.scss"; // Đảm bảo file CSS tồn tại

const BlogPage = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // Mock dữ liệu, có thể thay bằng API thực tế nếu cần
    const fetchPosts = async () => {
      const mockPosts = [
        {
          id: 1,
          title: "Chào mừng đến Horizon",
          content:
            "Horizon không chỉ là một shop thời trang mà còn là nơi các bạn trẻ tìm thấy phong cách riêng của mình. Với các sản phẩm đa dạng, chúng tôi cam kết mang đến chất lượng và sự hài lòng tối đa cho khách hàng. Tìm hiểu thêm về hành trình và giá trị cốt lõi của Horizon.",
          
          date: "28/12/2024",
        },
        {
          id: 2,
          title: "Mẹo phối đồ phong cách mùa đông",
          content:
            "Mùa đông không lạnh khi bạn biết cách phối đồ hợp thời. Tìm hiểu cách phối áo khoác dài với quần jeans, hoặc kết hợp áo len cổ lọ với chân váy dài. Đừng quên phụ kiện như khăn quàng cổ và mũ len để hoàn thiện phong cách của bạn.",
          
          date: "21/12/2024",
        },
        {
          id: 3,
          title: "10 Sản phẩm nổi bật tháng này",
          content:
            "Những sản phẩm bạn không thể bỏ lỡ trong tháng này, từ áo hoodie thoải mái đến giày sneaker thời thượng. Khám phá các xu hướng mới nhất tại Horizon để luôn tự tin và dẫn đầu phong cách.",
         
          date: "15/12/2024",
        },
        {
          id: 4,
          title: "Lịch sử phát triển của Horizon",
          content:
            "Horizon bắt đầu với một cửa hàng nhỏ vào năm 2010. Từ đó, chúng tôi đã không ngừng mở rộng và đổi mới để trở thành một trong những thương hiệu được yêu thích nhất. Đọc thêm để khám phá hành trình đáng kinh ngạc của chúng tôi.",
          
          date: "10/12/2024",
        },
      ];
      setPosts(mockPosts);
    };
    fetchPosts();
  }, []);

  return (
    <div className="blog-page">
      <h1 className="blog-page__title">Bài viết nổi bật</h1>
      <div className="blog-page__posts">
        {posts.map((post) => (
          <div className="blog-page__post" key={post.id}>
            <div className="blog-page__post-content">
              <h2 className="blog-page__post-title">{post.title}</h2>
              <p className="blog-page__post-date">{post.date}</p>
              <p className="blog-page__post-text">{post.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
