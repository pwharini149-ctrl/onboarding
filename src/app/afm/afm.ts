import { ChangeDetectionStrategy, Component, Input, OnInit, signal } from '@angular/core';
import { Api } from '../services/api';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Clipboard } from '@angular/cdk/clipboard';

@Component({
  selector: 'app-afm',
  standalone: false,
  templateUrl: './afm.html',
  styleUrl: './afm.css',
   changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Afm {
   @Input() res: any; 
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
  // data: any;

  // constructor(private apiService: Api) { }

  // ngOnInit(): void {
  //   // Example GET request
  //   this.apiService.getData().subscribe(
  //     (res) => {
  //       this.data = res;
  //       console.log('Data received:', res);
  //     },
  //     (err) => console.error(err)
  //   );
  // }

  // sendData(): void {
  //   const payload = { "search_keys": ["EAN", "UPC"] };
  //   this.apiService.postData(payload).subscribe(
  //     (res) => console.log('Response from POST:', res),
  //     (err) => console.error(err)
  //   );
  // }

