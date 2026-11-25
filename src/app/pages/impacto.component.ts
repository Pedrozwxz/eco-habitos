import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HabitoService } from '../services/habito.service';

const DICAS = [
  'Banhos de 5 minutos podem economizar dezenas de litros de água.',
  'Desligue aparelhos da tomada: o modo espera também gasta energia.',
  'Separe o lixo reciclável e leve até um ponto de coleta.',
  'Uma carona solidária tira um carro da rua.',
  'Uma refeição sem carne por semana já faz diferença.',
  'Leve sua própria sacola e garrafa reutilizável.',
  'Doe ou troque o que você não usa mais.',
];

@Component({
  selector: 'app-impacto',
  imports: [FormsModule],
  template: `
    <h2>Meu impacto</h2>

    <div class="cartoes">
      <div class="cartao">
        <span class="numero">{{ service.co2Economizado().toFixed(1) }} kg</span>
        <span>de CO₂ evitados</span>
      </div>
      <div class="cartao">
        <span class="numero">{{ service.totalConcluidos() }}</span>
        <span>hábitos concluídos</span>
      </div>
    </div>

    <h3>Meta semanal</h3>
    <label>
      Quero concluir
      <input type="number" min="1" [ngModel]="service.metaSemanal()"
             (ngModelChange)="service.definirMeta($event)" />
      hábitos por semana
    </label>
    <div class="barra"><div class="preenchido" [style.width.%]="progresso()"></div></div>
    <p>{{ service.totalConcluidos() }} de {{ service.metaSemanal() }}
      @if (progresso() >= 100) { — meta batida! 🎉 }</p>

    <h3>Dica do dia</h3>
    <p class="dica">💡 {{ dica }}</p>
  `,
})
export class ImpactoComponent {
  service = inject(HabitoService);
  // progresso em %, limitado a 100
  progresso = computed(() =>
    Math.min(100, (this.service.totalConcluidos() / (this.service.metaSemanal() || 1)) * 100)
  );
  // a dica muda a cada dia, usando a data como índice
  dica = DICAS[Math.floor(Date.now() / 86400000) % DICAS.length];
}
