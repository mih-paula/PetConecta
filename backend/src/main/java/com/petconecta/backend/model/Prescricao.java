package com.petconecta.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.time.LocalDate;
import jakarta.persistence.Table;


@Entity
@Table (name = "prescricao")


public class Prescricao {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idPrescricao;

    private String medicamento;
    private String frequencia;
    private LocalDate dataInicio;
    private LocalDate dataFim;


    //construtor vazio
    public Prescricao() {
    }

    //construtor com os atributos inicializados
    public Prescricao( String medicamento, String frequencia, LocalDate dataInicio, LocalDate dataFim) {
        this.medicamento = medicamento;
        this.frequencia = frequencia;
        this.dataInicio = dataInicio;
        this.dataFim = dataFim;
    }


    //encapsulamento
    public long getIdPrescricao() {
        return idPrescricao;
    }
    public void setIdPrescricao(long idPrescricao) {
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

    public LocalDate getDataInicio() {
        return dataInicio;
    }
    public void setDataInicio(LocalDate dataInicio) {
        this.dataInicio = dataInicio;
    }
    public LocalDate getDataFim() {
        return dataFim;
    }
    public void setDataFim(LocalDate dataFim) {
        this.dataFim = dataFim;
    }

}
