import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet, RouterLinkActive, RouterLink } from '@angular/router';

@Component({
  selector: 'app-example-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './example-root.html',
  styleUrl: './example-root.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExampleRoot {}
