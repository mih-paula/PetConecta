package com.petconecta.backend.model;
import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name= "tb_animais")
public class Animal {

    // Informações Gerais
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String tipo;
    private String racaEspecie;
    private String nome;
    private int idade;
    private float peso;
    private boolean sexo; // 0=macho 1=fêmea
    private boolean disponivelAdocao;
    private LocalDate dataChegada;

    // Funcionamento interno
    private boolean statusArquivamento;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name="adicionado_por_id", nullable=false, updatable = false)
    private Usuario adicionadoPor;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "editado_por_id")
    private Usuario editadoPor;
    private Instant ultimaEdicao;

    // Getters e Setters


    public Long getId() {
        return id;
    }

    public String getTipo() {
        return tipo;
    }

    public String getRacaEspecie() {
        return racaEspecie;
    }

    public String getNome() {
        return nome;
    }

    public int getIdade() {
        return idade;
    }

    public float getPeso() {
        return peso;
    }

    public boolean isSexo() {
        return sexo;
    }

    public boolean isDisponivelAdocao() {
        return disponivelAdocao;
    }

    public LocalDate getDataChegada() {
        return dataChegada;
    }

    public boolean isStatusArquivamento() {
        return statusArquivamento;
    }

    public Usuario getAdicionadoPor() {
        return adicionadoPor;
    }

    public Usuario getEditadoPor() {
        return editadoPor;
    }

    public Instant getUltimaEdicao() {
        return ultimaEdicao;
    }



}
