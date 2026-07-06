package com.gabriel.gestao_produtos.controller;

import com.gabriel.gestao_produtos.model.Produto;
import com.gabriel.gestao_produtos.service.ProdutoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/produtos")
public class ProdutoController {

    private ProdutoService service;

    public ProdutoController (ProdutoService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<Produto>> listar() {
        return ResponseEntity.ok(service.listar());
    }
    @GetMapping("/search")
    public ResponseEntity<List<Produto>> listarBySearch (@RequestParam("search") String search) {
        return ResponseEntity.ok(service.listarByDescOrNome(search));
    }

    @PostMapping
    public ResponseEntity<Produto> criar(@RequestBody Produto produto) {
        Produto salvo = service.criar(produto);
        return ResponseEntity.status(201).body(salvo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Produto> atualizar(@PathVariable Long id, @RequestBody Produto produto) {
        return service.atualizar(id, produto).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        boolean deletado = service.deletar(id);

        if (!deletado) {
            ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
}
