package com.petconecta.backend.model;

import jakarta.persistence.*;

import java.time.LocalDate;

@Table (name = "arquivamento_obito")
@Entity
@PrimaryKeyJoinColumn(name = "id_arquivamento")
public class ArquivamentoObito  extends Arquivamento{

    //atributos com getters e setters

    private String causaMorte;

    public String getCausaMorte() {
        return causaMorte;
    }

    public void setCausaMorte(String causaMorte) {
        this.causaMorte = causaMorte;
    }

    private LocalDate dataObito;

    public LocalDate getDataObito() {
        return dataObito;
    }

    public void setDataObito(LocalDate dataObito) {
        this.dataObito = dataObito;
    }

    public ArquivamentoObito (){
        setTipo(false);
    }

}
