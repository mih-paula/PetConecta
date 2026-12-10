package com.petconecta.backend.model;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.FetchType;
import jakarta.persistence.CascadeType;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;


@Entity
@Table (name = "ong") //indicando a tabela no bd

public class Ong {

    //atributo idOng sendo chave primária
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idOng;

    private String nome;
    private String cnpj;
    private String email;
    private String telefone;
    private LocalDateTime dataCadastro;



    //relacionamento: ong 1 localiza-se 1 endereco
    @OneToOne(fetch = FetchType.LAZY, optional = false, cascade = CascadeType.PERSIST)
    @JoinColumn(name = "id_endereco", nullable = false, unique = true)
    private Endereco endereco;


    //relacionamento: ong 1 possui 0..* usuario
    @OneToMany(mappedBy = "ong", fetch = FetchType.LAZY)
    private List<Usuario> usuarios = new ArrayList<>();



    //um construtor vazio para seguir a jpa
    public Ong() {

}
    //construtor inicializando os atributos
    public Ong(long idOng, String nome, String cnpj, String email, String telefone, LocalDateTime dataCadastro) {
        this.idOng = idOng;
        this.nome = nome;
        this.cnpj = cnpj;
        this.email = email;
        this.telefone = telefone;
        this.dataCadastro = LocalDateTime.now();
}


//encapsulamento com getters e setters
    public long getIdOng() {
        return idOng;
    }
    public void setIdOng(long id) {
        this.idOng = idOng;
    }

    public String getNome() {
        return nome;
    }
    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getCnpj() {
        return cnpj;
    }
    public void setCnpj(String cnpj) {
        this.cnpj = cnpj;
    }

    public String getEmail() {
        return email;
    }
    public void setEmail(String email) {
        this.email = email;
    }

    public String getTelefone() {
        return telefone;
    }
    public void setTelefone(String telefone) {
        this.telefone = telefone;
    }

    public LocalDateTime getDataCadastro() {
        return dataCadastro;
    }

    public void setDataCadastro(LocalDateTime dataCadastro) {
        this.dataCadastro = dataCadastro;
    }

    public Endereco getEndereco() {
        return endereco;
    }

    public void setEndereco(Endereco endereco) {
        this.endereco = endereco;
    }




}
