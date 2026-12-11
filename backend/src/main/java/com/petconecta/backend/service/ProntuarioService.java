package com.petconecta.backend.service;


import com.petconecta.backend.dto.ProntuarioRequest;
import com.petconecta.backend.dto.ProntuarioResponse;
import com.petconecta.backend.dto.VacinaRequest;
import com.petconecta.backend.dto.VacinaResponse;
import com.petconecta.backend.model.*;
import com.petconecta.backend.repository.AnimalRepository;
import com.petconecta.backend.repository.ProntuarioRepository;
import com.petconecta.backend.repository.VacinaRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class ProntuarioService {

    private final ProntuarioRepository prontuarioRepository;
    private final VacinaRepository vacinaRepository;
    private final AnimalRepository animalRepository;

    public ProntuarioService(ProntuarioRepository prontuarioRepository,
                             VacinaRepository vacinaRepository,
                             AnimalRepository animalRepository) {
        this.prontuarioRepository = prontuarioRepository;
        this.vacinaRepository = vacinaRepository;
        this.animalRepository = animalRepository;
    }


    //+registrar(idAnimal, dados): void
    @Transactional
    public ProntuarioResponse registrar(Long idAnimal, ProntuarioRequest dados) {
        if (idAnimal == null) {
            throw new IllegalArgumentException("O animal é obrigatório para registrar o prontuário.");
        }
        if (dados == null) {
            throw new IllegalArgumentException("Dados do prontuário são obrigatórios.");
        }

        Animal animal = animalRepository.findById(idAnimal)
                .orElseThrow(() -> new IllegalArgumentException("Animal não encontrado: " + idAnimal));

        Prontuario prontuario = prontuarioRepository.findByAnimalId(animalRepository.findById(idAnimal).get().getId())
                .orElseGet(() -> {
                    Prontuario novo = new Prontuario();
                    novo.setAnimal(animal);
                    return novo;
                });

        prontuario.setEstadoSaude(dados.getEstadoSaude() != null ? dados.getEstadoSaude() : EstadoSaude.SAUDAVEL);
        prontuario.setSituacaoCastrado(dados.getSituacaoCastrado() != null
                ? dados.getSituacaoCastrado()
                : SituacaoCastrado.NAO_SE_APLICA);

        prontuarioRepository.save(prontuario);
        return null;
    }

    @Transactional(readOnly = true)
    public Optional<ProntuarioResponse> buscarPorAnimal(Long idAnimal) {
        if (idAnimal == null) {
            throw new IllegalArgumentException("O animal é obrigatório.");
        }
        return prontuarioRepository.findByAnimalId(animalRepository.findById(idAnimal).get().getId()).map(this::toResponseDTO);
    }

    @Transactional(readOnly = true)
    public ProntuarioResponse buscarPorId(Long idProntuario) {
        return toResponseDTO(buscarEntidade(idProntuario));
    }

    @Transactional(readOnly = true)
    public List<VacinaResponse> listarVacinas(Long idProntuario) {
        if (idProntuario == null) {
            throw new IllegalArgumentException("O prontuário é obrigatório.");
        }
        return vacinaRepository.findByProntuario_IdProntuarioOrderByDataVacinaDesc(idProntuario)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // prontuario 1 recebe * Vacina
    @Transactional
    public VacinaResponse adicionarVacina(Long idProntuario, VacinaRequest dto) {
        if (dto == null || dto.getNomeVacina() == null || dto.getNomeVacina().isBlank()) {
            throw new IllegalArgumentException("O nome da vacina é obrigatório.");
        }
        Prontuario prontuario = buscarEntidade(idProntuario);

        Vacina vacina = new Vacina();
        vacina.setProntuario(prontuario);
        vacina.setNomeVacina(dto.getNomeVacina().trim());
        vacina.setDataVacina(dto.getDataVacina() != null ? dto.getDataVacina() : LocalDate.now());

        return toResponse(vacinaRepository.save(vacina));
    }

    @Transactional
    public void removerVacina(Long idVacina) {
        if (idVacina == null) {
            throw new IllegalArgumentException("A vacina é obrigatória.");
        }
        Vacina vacina = vacinaRepository.findById(idVacina)
                .orElseThrow(() -> new IllegalArgumentException("Vacina não encontrada: " + idVacina));
        vacinaRepository.delete(vacina);
    }


    private Prontuario buscarEntidade(Long idProntuario) {
        if (idProntuario == null) {
            throw new IllegalArgumentException("O prontuário é obrigatório.");
        }
        return prontuarioRepository.findById(idProntuario)
                .orElseThrow(() -> new IllegalArgumentException("Prontuário não encontrado: " + idProntuario));
    }

    private ProntuarioResponse toResponseDTO(Prontuario prontuario) {
        ProntuarioResponse dto = new ProntuarioResponse();
        dto.setIdProntuario(prontuario.getIdProntuario());
        dto.setEstadoSaude(prontuario.getEstadoSaude());
        dto.setSituacaoCastrado(prontuario.getSituacaoCastrado());

        if (prontuario.getAnimal() != null) {
            dto.setIdAnimal(prontuario.getAnimal().getId());
            dto.setNomeAnimal(prontuario.getAnimal().getNome());
        }
        if (prontuario.getIdProntuario() != null) {
            dto.setVacinas(listarVacinas(prontuario.getIdProntuario()));
        }
        return dto;
    }

    private VacinaResponse toResponse(Vacina vacina) {
        VacinaResponse dto = new VacinaResponse();
        dto.setIdVacina(vacina.getIdVacina());
        dto.setNomeVacina(vacina.getNomeVacina());
        dto.setDataVacina(vacina.getDataVacina());
        if (vacina.getProntuario() != null) {
            dto.setIdProntuario(vacina.getProntuario().getIdProntuario());
        }
        return dto;
    }
}