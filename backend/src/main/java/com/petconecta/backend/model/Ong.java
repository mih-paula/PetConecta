package com.petconecta.backend.model;

import java.sql.Date;

import jakarta.persistence.*;


@Entity
@OneToOne Endereco;
@OneToMany Usuario;
public class Ong {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idOng;
    private String nome;
    private String cnpj;
    private String email;
    private String telefone;
    private Date dataCadastro;

    public Ong() {

    }
    public Ong(long idOng, String nome, String cnpj, String email, String telefone,  Date dataCadastro) {
        this.idOng = idOng;
        this.nome = nome;
        this.cnpj = cnpj;
        this.email = email;
        this.telefone = telefone;
        this.dataCadastro = dataCadastro;
    }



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

    public Date getDataCadastro() {
        return dataCadastro;
    }
    public void setDataCadastro(Date dataCadastro) {
        this.dataCadastro = dataCadastro;
    }
}
