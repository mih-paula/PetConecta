package com.petconecta.backend.model;

import jakarta.persistence.*;

import java.time.LocalDate;

@Table (name = "arquivamento_obito")
@Entity
public class ArquivamentoObito  extends Arquivamento{

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)

    //atributos com getters e setters

    private long id_arquivamento_obito;

    public long getId_arquivamento_obito() {
        return id_arquivamento_obito;
    }

    private String CausaMorte;

    public String getCausaMorte() {
        return CausaMorte;
    }

    public void setCausaMorte(String causaMorte) {
        CausaMorte = causaMorte;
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
