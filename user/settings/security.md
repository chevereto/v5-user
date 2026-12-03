# Security

`/settings/security`

In this section you can configure the security of your account. Unlike other settings sections, there's no **Save changes** button: each action applies on its own.

## Two-factor authentication

Two-factor authentication adds an extra layer of security to your account using a time-based one-time password (TOTP). Once enabled, the website will ask for a security code from your authenticator app after you enter your password when you [sign in](../account/login.md).

You can use any TOTP authenticator app, such as Google Authenticator, Microsoft Authenticator, Authy, 1Password or Bitwarden.

### Enable two-factor authentication

When two-factor authentication is not enabled, this section shows a QR code and the message **Scan the QR code below with an authenticator application and enter the code displayed.**

To enable it:

* Open your **authenticator app** and add a new account by scanning the **QR code**
* Enter the 6-digit code shown by the app in the **OTP** field
* Click on **Submit**

Once verified, the section shows **Two-factor authentication is enabled.**

::: tip Authenticator entry
The entry added to your authenticator app is named after the website name and hostname, followed by your username and user ID. Use it to tell this website apart from other accounts in your app.
:::

::: warning New QR code on each attempt
A new QR code is generated every time you open this page and after every failed attempt. If you get **Invalid code**, remove the entry you just added from your authenticator app, scan the new QR code and try again.
:::

### Disable two-factor authentication

When two-factor authentication is enabled, this section shows a **Disable** button instead of the QR code.

To disable two-factor authentication:

* Click on the **Disable** button
* Confirm when asked **Do you really want to disable two-factor authentication?**

Once disabled, you can remove the entry for this website from your authenticator app. To enable it again, scan the new QR code shown on this page, as the previous entry is no longer valid.

### Lost authentication device

If you lose access to your authenticator app, you won't be able to complete the sign-in. Contact the website administrator, who can disable two-factor authentication for your account so you can sign in with your password and set it up again.

::: tip Recovery
Most authenticator apps can back up or sync their entries. Turn this on to avoid getting locked out if you lose or replace your device.
:::

## Troubleshooting

| Message      | What to do                                                                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Invalid code | The code didn't match. Scan the new QR code shown on the page, enter the current code from your app, and check that your device's clock is set automatically |
