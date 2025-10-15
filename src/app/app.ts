import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');

onHelpClick() {
  const helpUrl = 'https://w.amazon.com/bin/view/CMT-Automation/Channels/AFM/OnboardingGuide/'; // <-- define your link here
  window.open(helpUrl, '_blank'); // opens the link in a new tab
}

}
