import React from 'react';
import { useParams } from 'react-router-dom';
import ProductsPage from '../productsPage';

const CategoryPage = () => {
  const { category } = useParams();  // Lấy category từ URL path

  return <ProductsPage category={category} />; // Truyền category vào ProductsPage
};

export default CategoryPage;
