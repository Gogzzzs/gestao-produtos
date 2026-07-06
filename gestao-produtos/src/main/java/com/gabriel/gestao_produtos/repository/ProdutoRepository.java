package com.gabriel.gestao_produtos.repository;

import com.gabriel.gestao_produtos.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    @Query("SELECT p FROM Produto p WHERE LOWER(p.descricao) LIKE LOWER(CONCAT('%', :search,'%')) OR LOWER(p.nome) LIKE LOWER(CONCAT('%', :search, '%'))")
    List<Produto> buscarPorDescOuNome(@Param("search") String search);
}
