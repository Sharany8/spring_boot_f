package com.example.productmanagement.repository;

import com.example.productmanagement.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategoryIgnoreCase(String category);
    List<Product> findTop10ByOrderByQuantityDesc();
    List<Product> findTopByOrderByQuantityDesc(org.springframework.data.domain.Pageable pageable);
}
