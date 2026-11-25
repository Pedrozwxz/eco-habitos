import { Injectable, computed, signal } from '@angular/core';

export interface Habito {
  id: number;
  nome: string;
  categoria: string;
  concluido: boolean;
}


export const CATEGORIAS = [
  { nome: 'Transporte (carona, bicicleta)', co2: 2.5 },
  { nome: 'Energia (apagar luz, desligar aparelhos)', co2: 0.5 },
  { nome: 'Água (banho curto)', co2: 0.3 },
  { nome: 'Lixo (reciclar, reutilizar)', co2: 0.8 },
  { nome: 'Alimentação (refeição sem carne)', co2: 1.2 },
];


// nome  que a lista de hábitos fica guardada no navegador
const CHAVE_HABITOS = 'ecohabitos:lista';
// nome  que a meta semanal fica guardada no navegador
const CHAVE_META = 'ecohabitos:meta';

@Injectable({ providedIn: 'root' })
export class HabitoService {

  // quando o app abre, carrega os hábitos que estavam salvos no navegador
  habitos = signal<Habito[]>(this.carregarHabitos());
  metaSemanal = signal<number>(this.carregarMeta());

  totalConcluidos = computed(() => this.habitos().filter((h) => h.concluido).length);
  co2Economizado = computed(() =>
    this.habitos()
      .filter((h) => h.concluido)
      .reduce((soma, h) => soma + this.co2DaCategoria(h.categoria), 0)
  );

  adicionar(nome: string, categoria: string) {
    const novo: Habito = { id: Date.now(), nome, categoria, concluido: false };
    this.habitos.update((lista) => [...lista, novo]);
    this.salvar();
  }

  alternarConcluido(id: number) {
    this.habitos.update((lista) =>
      lista.map((h) => (h.id === id ? { ...h, concluido: !h.concluido } : h))
    );
    this.salvar();
  }

  remover(id: number) {
    this.habitos.update((lista) => lista.filter((h) => h.id !== id));
    this.salvar();
  }

  definirMeta(valor: number) {
    this.metaSemanal.set(valor);
    localStorage.setItem(CHAVE_META, String(valor));
  }

  co2DaCategoria(categoria: string): number {
    return CATEGORIAS.find((c) => c.nome === categoria)?.co2 ?? 0;
  }

  private salvar() {
    // transforma a lista em texto e guarda no navegador, e não perder quando fechar a página
    localStorage.setItem(CHAVE_HABITOS, JSON.stringify(this.habitos()));
  }


  private carregarHabitos(): Habito[] {
    try {
      // vai na gaveta do navegador e pega o texto que foi salvo antes
      const texto = localStorage.getItem(CHAVE_HABITOS);
      // se tinha algo salvo, volta a ser lista; se não tinha nada, começa com a lista vazia 
      return texto ? JSON.parse(texto) : [];
    } catch {
      return [];
    }
  }

  private carregarMeta(): number {
    const texto = localStorage.getItem(CHAVE_META);
    return texto ? Number(texto) : 5;
  }
}
