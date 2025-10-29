
import { BrowserModule } from '@angular/platform-browser';

// Required for Angular
import { NgModule } from '@angular/core';

// Required modules and components for this application

// HTTP modules required by MSAL
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';

// Required for MSAL
import { IPublicClientApplication, PublicClientApplication, InteractionType, BrowserCacheLocation, LogLevel } from '@azure/msal-browser';
import { MsalGuard, MsalInterceptor, MsalBroadcastService, MsalInterceptorConfiguration, MsalModule, MsalService, MSAL_GUARD_CONFIG, MSAL_INSTANCE, MSAL_INTERCEPTOR_CONFIG, MsalGuardConfiguration, MsalRedirectComponent } from '@azure/msal-angular';

const isIE = window.navigator.userAgent.indexOf('MSIE ') > -1 || window.navigator.userAgent.indexOf('Trident/') > -1;
const isMobile = true;

const b2cPolicies = {
  names: {
    signUpSignIn: 'B2C_1_SignUpSignInDriverApp',
  },
  authorities: {
    signUpSignIn: {
      authority: 'https://arkikb2cdev.b2clogin.com/arkikb2cdev.onmicrosoft.com/B2C_1_SignUpSignInDriverApp',
    },
  },
  authorityDomain: 'arkikb2cdev.b2clogin.com',
};

export function MSALInstanceFactory(): IPublicClientApplication {
  return new PublicClientApplication({
    auth: {
        clientId: '72666b67-d4e0-4ad1-9d9a-e96203a9f696', // 👈 tu App Registration ID
        authority: b2cPolicies.authorities.signUpSignIn.authority,
        knownAuthorities: [b2cPolicies.authorityDomain], // 👈 obligatorio en B2C
        redirectUri: isMobile
          ? "msauth.io.arkik.authdriver.dev://auth" // 👈 usa tu esquema
          : "http://localhost:8100",
        postLogoutRedirectUri: isMobile
          ? "msauth.io.arkik.authdriver.dev://auth"
          : "http://localhost:8100"
    },
    cache: {
      cacheLocation: BrowserCacheLocation.LocalStorage,
      storeAuthStateInCookie: isIE
    },
    system: {
      allowRedirectInIframe: true,
      asyncPopups: true,
      loadFrameTimeout: 10000
    }
  });
}

// MSAL Interceptor is required to request access tokens in order to access the protected resource (Graph)
export function MSALInterceptorConfigFactory(): MsalInterceptorConfiguration {
  const protectedResourceMap = new Map<string, Array<string>>();
  protectedResourceMap.set('https://graph.microsoft.com/v1.0/me', ['user.read']);

  return {
    interactionType: InteractionType.Redirect,
    protectedResourceMap
  };
}

// MSAL Guard is required to protect routes and require authentication before accessing protected routes
export function MSALGuardConfigFactory(): MsalGuardConfiguration {
  return {
    interactionType: InteractionType.Redirect,
    authRequest: {
      scopes: ['user.read']
    }
  };
}

