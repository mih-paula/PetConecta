package com.petconecta.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

import java.util.Date;


@Entity


public class Prescricao {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long idPrescricao;
    private String medicamento;
    private String frequencia;
    private Date dataInicio;
    private Date dataFim;

    public Prescricao() {
    }

    public long getIdPrescricao() {
        return idPrescricao;
    }
    public void setIdPrescricao(long id) {
        this.idPrescricao = idPrescricao;
    }

    public String getMedicamento() {
        return medicamento;
    }
    public void setMedicamento(String medicamento) {
        this.medicamento = medicamento;
    }

    public String getFrequencia() {
        return frequencia;
    }
    public void setFrequencia(String frequencia) {
        this.frequencia = frequencia;
    }

    public Date getDataInicio() {
        return dataInicio;
    }
    public void setDataInicio(Date dataInicio) {
        this.dataInicio = dataInicio;
    }
    public Date getDataFim() {
        return dataFim;
    }
    public void setDataFim(Date dataFim) {
        this.dataFim = dataFim;
    }

}
