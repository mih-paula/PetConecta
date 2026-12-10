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

    public void setId(Long id) {
        this.id = id;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public String getRacaEspecie() {
        return racaEspecie;
    }

    public void setRacaEspecie(String racaEspecie) {
        this.racaEspecie = racaEspecie;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public int getIdade() {
        return idade;
    }

    public void setIdade(int idade) {
        this.idade = idade;
    }

    public float getPeso() {
        return peso;
    }

    public void setPeso(float peso) {
        this.peso = peso;
    }

    public boolean isSexo() {
        return sexo;
    }

    public void setSexo(boolean sexo) {
        this.sexo = sexo;
    }

    public boolean isDisponivelAdocao() {
        return disponivelAdocao;
    }

    public void setDisponivelAdocao(boolean disponivelAdocao) {
        this.disponivelAdocao = disponivelAdocao;
    }

    public LocalDate getDataChegada() {
        return dataChegada;
    }

    public void setDataChegada(LocalDate dataChegada) {
        this.dataChegada = dataChegada;
    }

    public boolean isStatusArquivamento() {
        return statusArquivamento;
    }

    public void setStatusArquivamento(boolean statusArquivamento) {
        this.statusArquivamento = statusArquivamento;
    }

    public Usuario getAdicionadoPor() {
        return adicionadoPor;
    }

    public void setAdicionadoPor(Usuario adicionadoPor) {
        this.adicionadoPor = adicionadoPor;
    }

    public Usuario getEditadoPor() {
        return editadoPor;
    }

    public void setEditadoPor(Usuario editadoPor) {
        this.editadoPor = editadoPor;
    }

    public Instant getUltimaEdicao() {
        return ultimaEdicao;
    }

    public void setUltimaEdicao(Instant ultimaEdicao) {
        this.ultimaEdicao = ultimaEdicao;
    }
}
