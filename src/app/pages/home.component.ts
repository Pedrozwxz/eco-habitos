import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CATEGORIAS, HabitoService } from '../services/habito.service';
import { HabitoItemComponent } from '../components/habito-item.component';

@Component({
  selector: 'app-home',
  imports: [FormsModule, HabitoItemComponent],
  template: `
    <h2>Meus hábitos sustentáveis</h2>

    <form (ngSubmit)="adicionar()">
      <input name="nome" [(ngModel)]="novoNome" placeholder="Ex.: Fui de carona para a faculdade" />
      <select name="categoria" [(ngModel)]="novaCategoria">
        @for (c of categorias; track c.nome) {
          <option [value]="c.nome">{{ c.nome }}</option>
        }
      </select>
      <button type="submit">Adicionar</button>
    </form>

    <ul>
      @for (h of service.habitos(); track h.id) {
        <app-habito-item
          [habito]="h"
          (concluir)="service.alternarConcluido($event)"
          (remover)="service.remover($event)" />
      } @empty {
        <p class="vazio">Nenhum hábito ainda. Adicione o primeiro!</p>
      }
    </ul>
  `,
})
export class HomeComponent {
  service = inject(HabitoService);
  categorias = CATEGORIAS;
  novoNome = '';
  novaCategoria = CATEGORIAS[0].nome;

  adicionar() {
    if (!this.novoNome.trim()) return; // não aceita nome vazio
    this.service.adicionar(this.novoNome.trim(), this.novaCategoria);
    this.novoNome = '';
  }
}
