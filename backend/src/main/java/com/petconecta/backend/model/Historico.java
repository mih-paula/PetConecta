package com.petconecta.backend.model;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.util.Optional;

@Entity
@Table(name = "historico")
public class Historico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idHistorico;               // Long, not long

    @Enumerated(EnumType.STRING)            // stores "VACINA", not a number
    @Column(nullable = false)
    private TipoHistorico tipo;

    @Column(length = 1000)
    private String descricao;

    @Column(nullable = false)
    private LocalDate data;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_animal", nullable = false, updatable = false)
    private Animal animal;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "adicionado_por_id", nullable = false, updatable = false)
    private Usuario adicionadoPor;

    public Historico() {}

    public Historico(TipoHistorico tipo, String descricao, LocalDate data,
                     Animal animal, Usuario adicionadoPor) {
        this.tipo = tipo;
        this.descricao = descricao;
        this.data = data;
        this.animal = animal;
        this.adicionadoPor = adicionadoPor;
    }

    public Long getIdHistorico() { return idHistorico; }
    public void setIdHistorico(Long idHistorico) { this.idHistorico = idHistorico; }

    public TipoHistorico getTipo() { return tipo; }
    public void setTipo(TipoHistorico tipo) { this.tipo = tipo; }

    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }

    public LocalDate getData() { return data; }
    public void setData(LocalDate data) { this.data = data; }

    public Animal getAnimal() { return animal; }
    public void setAnimal(Animal animal) { this.animal = animal; }

    public Usuario getAdicionadoPor() { return adicionadoPor; }
    public void setAdicionadoPor(Usuario adicionadoPor) { this.adicionadoPor = adicionadoPor; }
}