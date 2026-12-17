import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import usuarios from '../../dados-demo/usuarios.json'
import { listarPontos, criarPonto } from '../Services/pontoService'
import { montarColetas, montarEventos, gerarCodigoAmostra, proximaEtapa, rotuloEtapa } from '../Services/coletaService'

const CHAVE = 'aquaroutes:estado:v1'
const VAZIO = { coletasNovas: [], etapas: {}, sync: {}, eventosNovos: [], pontosNovos: [], ultimaSync: null }

function carregar() {
  try {
    const texto = localStorage.getItem(CHAVE)
    if (texto) return { ...VAZIO, ...JSON.parse(texto) }
  } catch {
    /* armazenamento indisponível: segue com o estado em memória */
  }
  return { ...VAZIO, ultimaSync: new Date().toISOString() }
}

const Contexto = createContext(null)
export const useDados = () => useContext(Contexto)

export function DadosProvider({ children }) {
  const [estado, setEstado] = useState(carregar)
  const usuario = useMemo(() => usuarios.find((u) => u.nome === 'Andrielly') ?? usuarios[0], [])

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(estado))
    } catch {
      /* ignora */
    }
  }, [estado])

  const coletas = useMemo(() => montarColetas(estado), [estado])
  const eventos = useMemo(() => montarEventos(estado), [estado])
  const pontos = useMemo(() => listarPontos(estado.pontosNovos), [estado.pontosNovos])

  const registrarColeta = useCallback(
    (dados) => {
      const quando = new Date(dados.dataHora)
      const codigoAmostra = gerarCodigoAmostra(dados.pontoId, quando, coletas)
      const nova = {
        idCelular: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        codigoAmostra,
        pontoId: dados.pontoId,
        dataHora: dados.dataHora,
        responsavel: usuario.nome,
        tipoAgua: dados.tipoAgua,
        observacoes: dados.observacoes,
        resultados: dados.resultados,
        etapa: 'coleta',
        sync: 'pendente',
      }
      const evento = { dataHora: new Date().toISOString(), usuario: usuario.nome, acao: 'Coleta registrada', campo: null, valorAnterior: null, valorNovo: null, codigoAmostra }
      setEstado((s) => ({ ...s, coletasNovas: [...s.coletasNovas, nova], eventosNovos: [...s.eventosNovos, evento] }))
      return codigoAmostra
    },
    [coletas, usuario],
  )

  const avancarEtapa = useCallback(
    (codigo) => {
      const atual = coletas.find((c) => c.codigoAmostra === codigo)
      const prox = atual && proximaEtapa(atual.etapa)
      if (!prox) return
      const evento = {
        dataHora: new Date().toISOString(),
        usuario: usuario.nome,
        acao: `Etapa alterada para ${rotuloEtapa(prox)}`,
        campo: 'etapa',
        valorAnterior: atual.etapa,
        valorNovo: prox,
        codigoAmostra: codigo,
      }
      setEstado((s) => ({
        ...s,
        etapas: { ...s.etapas, [codigo]: prox },
        sync: { ...s.sync, [codigo]: 'pendente' },
        eventosNovos: [...s.eventosNovos, evento],
      }))
    },
    [coletas, usuario],
  )

  const sincronizar = useCallback(() => {
    setEstado((s) => {
      const sync = { ...s.sync }
      montarColetas(s).forEach((c) => {
        if (c.sync === 'pendente') sync[c.codigoAmostra] = 'sincronizado'
      })
      return { ...s, sync, ultimaSync: new Date().toISOString() }
    })
  }, [])

  const adicionarPonto = useCallback(
    (dados) => {
      const ponto = criarPonto(dados, pontos)
      setEstado((s) => ({ ...s, pontosNovos: [...s.pontosNovos, ponto] }))
      return ponto
    },
    [pontos],
  )

  const valor = { usuario, coletas, eventos, pontos, ultimaSync: estado.ultimaSync, registrarColeta, avancarEtapa, sincronizar, adicionarPonto }
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}
