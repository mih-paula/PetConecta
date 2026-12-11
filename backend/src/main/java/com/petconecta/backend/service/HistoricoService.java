package com.petconecta.backend.service;

import com.petconecta.backend.dto.HistoricoRequest;
import com.petconecta.backend.dto.HistoricoResponse;
import com.petconecta.backend.model.Animal;
import com.petconecta.backend.model.Historico;
import com.petconecta.backend.model.Prontuario;
import com.petconecta.backend.model.Usuario;
import com.petconecta.backend.repository.AnimalRepository;
import com.petconecta.backend.repository.HistoricoRepository;
import com.petconecta.backend.repository.ProntuarioRepository;
import com.petconecta.backend.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class HistoricoService {

    private final HistoricoRepository historicoRepository;
    private final AnimalRepository animalRepository;
    private final UsuarioRepository usuarioRepository;
    private final ProntuarioRepository prontuarioRepository;

    public HistoricoService(HistoricoRepository historicoRepository,
                            AnimalRepository animalRepository,
                            UsuarioRepository usuarioRepository,
                            ProntuarioRepository prontuarioRepository) {
        this.historicoRepository = historicoRepository;
        this.animalRepository = animalRepository;
        this.usuarioRepository = usuarioRepository;
        this.prontuarioRepository = prontuarioRepository;
    }

    //+listarPorAnimal(idAnimal)
    @Transactional(readOnly = true)
    public List<HistoricoResponse> listarPorAnimal(Long idAnimal) {
        if (idAnimal == null) {
            throw new IllegalArgumentException("O animal é obrigatório para listar o histórico.");
        }
        return historicoRepository.findByAnimal(animalRepository.findById(idAnimal))
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public HistoricoResponse buscarPorId(Long idHistorico) {
        return toResponse(buscarEntidade(idHistorico));
    }


    // Registra um novo histórico (CONSULTA, EXAME, ACIDENTE, ATUALIZACAO_SAUDE, ADOCAO ou OBITO).
    @Transactional
    public HistoricoResponse registrar(HistoricoRequest dto) {
        Historico historico = new Historico();
        preencher(historico, dto);
        return toResponse(historicoRepository.save(historico));
    }

    @Transactional
    public HistoricoResponse atualizar(Long idHistorico, HistoricoRequest dto) {
        Historico historico = buscarEntidade(idHistorico);
        preencher(historico, dto);
        return toResponse(historicoRepository.save(historico));
    }

    @Transactional
    public void excluir(Long idHistorico) {
        historicoRepository.delete(buscarEntidade(idHistorico));
    }



    private Historico buscarEntidade(Long idHistorico) {
        if (idHistorico == null) {
            throw new IllegalArgumentException("O histórico é obrigatório.");
        }
        return historicoRepository.findById(idHistorico)
                .orElseThrow(() -> new IllegalArgumentException("Histórico não encontrado: " + idHistorico));
    }

    private void preencher(Historico historico, HistoricoRequest dto) {
        if (dto == null) {
            throw new IllegalArgumentException("Dados do histórico são obrigatórios.");
        }
        if (dto.getTipo() == null) {
            throw new IllegalArgumentException("O tipo do histórico é obrigatório.");
        }
        if (dto.getIdAnimal() == null) {
            throw new IllegalArgumentException("O animal é obrigatório.");
        }

        historico.setTipo(dto.getTipo());
        historico.setDescricao(dto.getDescricao());
        historico.setData(dto.getData() != null ? dto.getData() : LocalDate.now());
        historico.setAnimal(buscarAnimal(dto.getIdAnimal()));
        historico.setProntuario(dto.getIdProntuario() != null ? buscarProntuario(dto.getIdProntuario()) : null);
        historico.setResponsavel(dto.getIdResponsavel() != null ? buscarResponsavel(dto.getIdResponsavel()) : null);
    }

    private Animal buscarAnimal(Long idAnimal) {
        return animalRepository.findById(idAnimal)
                .orElseThrow(() -> new IllegalArgumentException("Animal não encontrado: " + idAnimal));
    }

    private Prontuario buscarProntuario(Long idProntuario) {
        return prontuarioRepository.findById(idProntuario)
                .orElseThrow(() -> new IllegalArgumentException("Prontuário não encontrado: " + idProntuario));
    }

    private Usuario buscarResponsavel(Long idResponsavel) {
        return usuarioRepository.findById(idResponsavel)
                .orElseThrow(() -> new IllegalArgumentException("Responsável não encontrado: " + idResponsavel));
    }

    private HistoricoResponse toResponse(Historico historico) {
        HistoricoResponse dto = new HistoricoResponse();
        dto.setIdHistorico(historico.getIdHistorico());
        dto.setTipo(historico.getTipo());
        dto.setDescricao(historico.getDescricao());
        dto.setData(historico.getData());

        if (historico.getAnimal() != null) {
            dto.setIdAnimal(historico.getAnimal().getId());
            dto.setNomeAnimal(historico.getAnimal().getNome());
        }
        if (historico.getProntuario() != null) {
            dto.setIdProntuario(historico.getProntuario().getIdProntuario());
        }
        if (historico.getResponsavel() != null) {
            dto.setIdResponsavel(historico.getResponsavel().getId());
            dto.setNomeResponsavel(historico.getResponsavel().getNome());
        }
        return dto;
    }
}
