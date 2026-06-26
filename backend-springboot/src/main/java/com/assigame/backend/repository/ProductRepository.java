package com.assigame.backend.repository;

import com.assigame.backend.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, String> {
    List<Product> findByMerchantId(String merchantId);
    List<Product> findByCategory(String category);
}
