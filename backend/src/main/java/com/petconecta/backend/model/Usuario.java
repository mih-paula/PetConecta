package com.petconecta.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Column;
import jakarta.persistence.Id;
import jakarta.persistence.EnumType;
import java.util.Date;

@Entity
public class Usuario {

@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idUsuario;
    private String nomeCompleto;
    private String telefone;
    private String email;
    private String senhaHash;
    private String trocarSenha;
    private Boolean ativo;
    private Date dataCriacao;

public Usuario() {
    this.dataCriacao = new Date();
    }

public Usuario(long id, String nomeCompleto, String telefone, String email, String senha, Boolean ativo) {
     this.id = id;
     this.nome = nomeCompleto;
     this.telefone = telefone;
     this.email = email;
     this.senhaHash = senhaHash;
     this.trocarSenha = trocarSenha;
     this.ativo = ativo;
     this.dataCriacao = new Date();
}

public Long getIdUsuario() {
    return idUsuario;
}
public void setIdUsuario(long idUsuario) {
    this.idUsuario = idUsuario;
}

    public String getNome() {
        return nome;
    }
    public void setNome(String nomeCompleto) {
        this.nome = nomeCompleto;
    }


    public String getTelefone() {
        return telefone;
    }
    public void setTelefone(String telefone) {
        this.telefone = telefone;
    }


    public String getEmail() {
        return email;
    }
    public void setEmail(String email) {
        this.email = email;
    }


    public String getSenha() {
        return senha;
    }
    public void setSenha(String senha) {
        this.senha = senha;
    }


    public Boolean getAtivo() {
        return ativo;
    }
    public void setAtivo(Boolean ativo) {
        this.ativo = ativo;
    }


    public Date getDataCriacao() {
        return dataCriacao;
    }
    public void setDataCriacao(Date dataCriacao) {
        this.dataCriacao = dataCriacao;
    }

    public Papel getPapel() {
        return papel;
    }

    public void setPapel(Papel papel) {
        this.papel = papel;
    }
}


public String getTelefone() {
    return telefone;
}
public void setTelefone(String telefone) {
    this.telefone = telefone;
}


public String getEmail() {
    return email;
}
public void setEmail(String email) {
    this.email = email;
}


public String getSenha() {
    return senhaHash;
}
public void setSenha(String senha) {
    this.senhaHash = senha;
}

public String getTrocarSenha() {
    return trocarSenha;
}
public void setTrocarSenha(String trocarSenha) {
    this.trocarSenha = trocarSenha;
}


public Boolean getAtivo() {
    return ativo;
}
public void setAtivo(Boolean ativo) {
    this.ativo = ativo;
}


public Date getDataCriacao() {
    return dataCriacao;
}
public void setDataCriacao(Date dataCriacao) {
    this.dataCriacao = dataCriacao;
}

