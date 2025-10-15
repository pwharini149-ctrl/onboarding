import { ChangeDetectionStrategy, Component, Input, signal } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Clipboard } from '@angular/cdk/clipboard';

@Component({
  selector: 'app-ri',
  standalone: false, // keep false if declared in a module
  templateUrl: './ri.html',
  styleUrls: ['./ri.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Ri {
   @Input() res1: any; 
  readonly panelOpenState = signal(false);
  constructor(private clipboard: Clipboard, private snackBar: MatSnackBar) {}

  copyToClipboard(content: string | undefined) {
    if (!content) return;
    const success = this.clipboard.copy(content);
    if (success) {
      this.snackBar.open('Copied to clipboard!', 'Close', { duration: 2000 });
    } else {
      this.snackBar.open('Failed to copy.', 'Close', { duration: 2000 });
    }
  }
}
