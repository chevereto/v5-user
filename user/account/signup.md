# Create account

Creating an account will allow you to associate content with a user and access other Chevereto features.

<video class="media-screen" width="100%" controls autoplay>
<source src="../../src/screen/signup.webm" type="video/webm">
</video>

* In the top bar, click on **Sign in**
* In the next window click on **Sign up**
* Complete the **registration form**
* Select the checkbox for **terms** and **privacy policies**
* Click on **Create account** to complete the registration

::: tip
You can also go directly to `/signup` on the website. If you are already signed in, you will be taken to your profile instead.
:::

## Registration form

| Field    | Requirements                                                    |
| -------- | --------------------------------------------------------------- |
| Email    | A valid email address not used by another account               |
| Username | 3 to 16 characters, using only letters, numbers and `_`         |
| Password | 6 to 128 characters                                             |

* Usernames are converted to lowercase.
* Some usernames are reserved because they match website routes (for example `account`, `api`, `upload`, `tags` or `profile`). If your username is rejected, try a different one.
* Use the eye icon in the password field to show or hide the password you are typing.

Depending on the website settings, the form may also include:

* **Minimum age**: A checkbox to confirm that you are at least the required age.
* **CAPTCHA**: A challenge to verify that you are not a robot. It is usually shown after repeated failed attempts.

## Email confirmation

If the website requires email confirmation, your account isn't active right after you create it:

* You will be taken to an **Awaiting confirmation** page
* Check your inbox for an email titled **Confirmation required at** followed by the website name
* Click on the activation link in the email to activate your account

If the website doesn't require email confirmation, you will be signed in right away, taken to your profile, and sent a welcome email.

::: warning
Unconfirmed accounts expire after **48 hours**. After that, the username and email are released and you can create the account again.
:::

### Didn't get the email?

* Check your spam or junk folder
* On the **Awaiting confirmation** page, click on **Resend activation** to get a new activation email
* You can also go to **Sign in** → **Sign up** and click on **resend account activation**, then enter your username or email address

## Create account with another service

If the website has social login enabled, buttons like **Sign in with** followed by the service name are shown below the form. Use them to create your account with an existing account from that service.

## Troubleshooting

| Message                                         | What to do                                                                                    |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Invalid username                                | Check the username rules above, or choose another one because it may be reserved              |
| Username already being used                     | Choose a different username                                                                   |
| Email already being used                        | [Sign in](login.md) instead, or [reset your password](password-forgot.md)                     |
| You must agree to the terms and privacy policy  | Select the terms and privacy policy checkbox                                                  |
| CAPTCHA says you are a robot                    | Complete the CAPTCHA challenge again                                                          |
| Spam detected                                   | Your IP, email or username was flagged as spam. Contact the website administrator             |
| Account creation is disabled...                 | The website can't send email at this time. Contact the website administrator                  |

::: info
If you can't find the **Sign up** option, the website administrator has disabled account creation.
:::

<!-- <img class="media-screen" src="../../src/screen/entrar.png" width="400"/> -->
<!-- <img class="media-screen" src="../../src/screen/login.png" width="400"/> -->
