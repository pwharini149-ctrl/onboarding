import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Afm } from './afm/afm';
import { Ri } from './ri/ri';
import {MatExpansionModule} from '@angular/material/expansion';
import { Inputs } from './inputs/inputs';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
@NgModule({
  declarations: [
    App,
    Afm,
    Ri,
    Inputs
  ],
  imports: [
    BrowserModule,
    AppRoutingModule, HttpClientModule, MatExpansionModule,ReactiveFormsModule,
    MatFormFieldModule,MatGridListModule,MatProgressBarModule,
    MatInputModule,FormsModule,MatProgressSpinnerModule,
    MatButtonModule,MatCardModule,MatCheckboxModule,ClipboardModule,MatSnackBarModule, MatIconModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
