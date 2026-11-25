import { Component, input, output } from '@angular/core';
import { Habito } from '../services/habito.service';

// mostra um hábito da lista e avisa a tela principal quando clica nos botões
@Component({
  selector: 'app-habito-item',
  template: `
    <li [class.feito]="habito().concluido">
      <div>
        <strong>{{ habito().nome }}</strong>
        <small>{{ habito().categoria }}</small>
      </div>
      <div class="acoes">
        <button (click)="concluir.emit(habito().id)">
          {{ habito().concluido ? 'Desfazer' : 'Concluir' }}
        </button>
        <button class="perigo" (click)="remover.emit(habito().id)">Remover</button>
      </div>
    </li>
  `,
})
export class HabitoItemComponent {
  // O item recebe o hábito que a tela principal mandou
  habito = input.required<Habito>(); 
  // quando clica em Concluir, avisa a tela principal mandando o id do hábito
  concluir = output<number>();       
 //clicando em Remover, avisa a tela principal mandando o id do hábito
  remover = output<number>();        
}
