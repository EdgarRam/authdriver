// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  B2C_tenantName: 'arkikb2cdev',
  B2C_clientId: '8c7c1a59-460a-41eb-8fde-b46dd4c2d390',
  B2C_signInPolicy: 'B2C_1_LoginCleanTest',
  B2C_signInPolicy2: 'B2C_1A_SIGNUP_SIGNIN',
  B2C_redirectUri: 'https://dev.arkik.io',
  B2C_signUpPolicy: 'B2C_1_LoginCleanTest',
  B2C_signup_redirectUri: 'https://dev.arkik.io/myaccount/',
  B2C_signout: 'https://arkikb2cdev.b2clogin.com/arkikb2cdev.onmicrosoft.com/b2c_1_logincleantest/oauth2/v2.0/logout?post_logout_redirect_uri=https%3A%2F%2Fscstdarkdb2c.blob.core.windows.net%2Fb2cstatic%2Flogout%2Flogout.html%27',

};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
