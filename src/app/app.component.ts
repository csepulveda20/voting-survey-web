import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { voteProvider } from './infrastructure/providers/vote.povider';
import { votingProvider } from './infrastructure/providers/voting.provider';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers: [...voteProvider, ...votingProvider]
})
export class AppComponent {
  title = 'voting-survey-web';
}
