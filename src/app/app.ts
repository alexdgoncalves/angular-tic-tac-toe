import { Component, signal } from '@angular/core';
import { Grid } from "./game/components/grid/grid";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Grid],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tic-tac-toe');
}
