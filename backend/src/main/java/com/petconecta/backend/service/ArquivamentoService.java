package com.petconecta.backend.service;
import com.petconecta.backend.dto.ArquivarAdocaoRequest;
import com.petconecta.backend.dto.ArquivarObitoRequest;
import com.petconecta.backend.model.*;
import com.petconecta.backend.repository.AdotanteRepository;
import com.petconecta.backend.repository.AnimalRepository;
import com.petconecta.backend.repository.ArquivamentoRepository;
import com.petconecta.backend.repository.UsuarioRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;
import java.time.LocalDate;

@Service
public class ArquivamentoService {

    private final UsuarioRepository usuarioRepository;
    private final AnimalRepository animalRepository;
    private final AdotanteRepository adotanteRepository;
    private ArquivamentoRepository arquivamentoRepository;

    public ArquivamentoService(UsuarioRepository usuarioRepository,
                               AnimalRepository animalRepository,
                               AdotanteRepository adotanteRepository,
                               ArquivamentoRepository arquivamentoRepository) {
        this.usuarioRepository = usuarioRepository;
        this.animalRepository = animalRepository;
        this.adotanteRepository = adotanteRepository;
        this.arquivamentoRepository = arquivamentoRepository;
    }

    @Transactional
    public void arquivarPorAdocao(Long id, ArquivarAdocaoRequest request, Long usuarioId) {
        Animal animal = buscarAnimalAtivo(id);
        Usuario usuario = buscarUsuario(usuarioId);
        Adotante adotante = adotanteRepository.findById(request.idAdotante())
                .orElseThrow(() -> new EntityNotFoundException("Adotante não encontrado: " + request.idAdotante()));


        ArquivamentoAdocao arquivamento = new ArquivamentoAdocao();
        arquivamento.setIdAdotante(adotante);
        arquivamento.setDataAdocao(request.dataAdocao());
        preencherDadosComuns(arquivamento, animal, usuario);
        arquivamentoRepository.save(arquivamento);

        marcarComoArquivado(animal, usuario);
    }

    @Transactional
    public void arquivarPorObito(Long id, ArquivarObitoRequest request, Long usuarioId) {
        Animal animal = buscarAnimalAtivo(id);
        Usuario usuario = buscarUsuario(usuarioId);

        ArquivamentoObito arquivamento = new ArquivamentoObito();
        arquivamento.setCausaMorte(request.causaMorte());
        arquivamento.setDataObito(request.dataObito());
        preencherDadosComuns(arquivamento, animal, usuario);
        arquivamentoRepository.save(arquivamento);

        marcarComoArquivado(animal, usuario);
    }

    @Transactional
    public void desarquivar(Long id, Long usuarioId) {
        Animal animal = animalRepository.findById(id)
                .orElseThrow(() -> animalNaoEncontrado(id));
        arquivamentoRepository.findByAnimal_Id(id).ifPresent(arquivamentoRepository::delete); //apaga o registro de adoção/óbito senão o unique impede de arquivar de novo
        animal.setStatusArquivamento(false);
        registrarEdicao(animal, buscarUsuario(usuarioId));
    }

    //helpers

    private void preencherDadosComuns(Arquivamento arquivamento, Animal animal, Usuario usuario) {
        arquivamento.setAnimal(animal);
        arquivamento.setArquivadoPor(usuario);
        arquivamento.setDataArquivamento(LocalDate.now());
    }

    private void marcarComoArquivado(Animal animal, Usuario usuario) {
        animal.setStatusArquivamento(true);
        animal.setDisponivelAdocao(false);
        registrarEdicao(animal, usuario);
    }

    private void registrarEdicao(Animal animal, Usuario usuario) {
        animal.setEditadoPor(usuario);
        animal.setUltimaEdicao(Instant.now());
    }


    private Animal buscarAnimalAtivo(Long id) {
        return animalRepository.findById(id)
                .filter(a -> !a.isStatusArquivamento())
                .orElseThrow(() -> animalNaoEncontrado(id));
    }

    private Usuario buscarUsuario(Long id) {
        return usuarioRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado: " + id));
    }

    private EntityNotFoundException animalNaoEncontrado(Long id) {
        return new EntityNotFoundException("Animal não encontrado: " + id);
    }

}
