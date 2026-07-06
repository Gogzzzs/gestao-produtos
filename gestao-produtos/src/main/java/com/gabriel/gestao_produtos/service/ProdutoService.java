package com.gabriel.gestao_produtos.service;

import com.gabriel.gestao_produtos.model.Produto;
import com.gabriel.gestao_produtos.repository.ProdutoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProdutoService {
    private final ProdutoRepository repository;

    public ProdutoService(ProdutoRepository repository) {
        this.repository = repository;
    }

    public List<Produto> listar() {
        return repository.findAll();
    }

    public List<Produto> listarByDescOrNome(String search) {
        return repository.buscarPorDescOuNome(search);
    }

    public Produto criar(Produto produto) {
        return repository.save(produto);
    }

    public Optional<Produto> atualizar (Long id, Produto produto) {
        if (!repository.existsById(id)) return Optional.empty();

        produto.setId(id);
        Produto att = repository.save(produto);

        return Optional.of(att);
    }

    public boolean deletar (Long id) {
        if (!repository.existsById(id)) return false;
        repository.deleteById(id);
        return true;
    }


}
