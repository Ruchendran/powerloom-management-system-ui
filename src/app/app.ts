import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Loader } from './loader/loader';
import { GenericData } from './services/generic-data';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Loader
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor(
    public genericData: GenericData
  ) {

  }
  protected readonly title = signal('powerloom-management-system-ui');
}
