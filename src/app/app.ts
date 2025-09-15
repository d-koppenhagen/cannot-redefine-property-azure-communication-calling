import { Component, signal } from '@angular/core';
import { CallClient } from '@azure/communication-calling';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('cannot-redefine-property-azure-communication-calling');

  constructor() {
    const callClient = new CallClient();
  }
}
