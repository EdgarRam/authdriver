import { Component, OnInit } from '@angular/core';
import { MsalBroadcastService, MsalService } from '@azure/msal-angular';
import { App } from '@capacitor/app';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit{

  private readonly _destroying$ = new Subject<void>();

  constructor(
    private authService: MsalService,
    private msalBroadcastService: MsalBroadcastService
  ) {

    this.authService.instance.handleRedirectPromise().then(result => {
      console.log('Redirect handled:', result);
      if (result && result.account) {
        this.authService.instance.setActiveAccount(result.account);
      }
    });

    App.addListener('appUrlOpen', async (event) => {
      console.log('App opened with URL: ' + event.url);

      if (event.url.includes('msauth.io.arkik.authdriver.dev://auth')) {
        // Handle the redirect URL from MSAL authentication
        // You can extract tokens or perform necessary actions here
         try {
          // MSAL espera una URL absoluta (con el hash #state y code)
          const result = await this.authService.instance.handleRedirectPromise(event.url);

          if (result && result.account) {
            console.log('✅ Login exitoso:', result);
            this.authService.instance.setActiveAccount(result.account);
            console.log('✅ Login exitoso:', result.account);
          } else {
            console.log('⚠️ No se recibió account en la respuesta');
          }
        } catch (error) {
          console.error('❌ Error procesando la URL de MSAL:', error);
        }
      }
    });

  }

  async ngOnInit(): Promise<void> {
    try {
      await this.authService.instance.initialize(); // 👈 evita el error
      console.log('MSAL inicializado correctamente');

      // Manejo de redirección si aplica
    } catch (err) {
      console.error('Error inicializando MSAL:', err);
    }
    this.msal();
  }

  login(){
    this.authService.loginRedirect();
  }

  msal(){
    this.authService.loginPopup().subscribe((result) => {
      console.log('Login successful:', result);
      this.authService.instance.setActiveAccount(result.account);
    });
    // Used for storing and displaying token expiration
    this.msalBroadcastService.msalSubject$.subscribe(msg => {
      console.log(msg, msg);
    });
    this.msalBroadcastService.inProgress$
      .pipe(
        takeUntil(this._destroying$)
      )
      .subscribe(() => {
      });
  }

  ngOnDestroy(): void {
    this._destroying$.next(undefined);
    this._destroying$.complete();
  }
}
