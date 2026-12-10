# Apertura.co

A six-page photography print shop built with HTML, CSS, and vanilla JavaScript.

Run a static server from the repository root and open `index.html`. For example, if Python 3 is installed, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000). Use localhost or HTTPS for the account demo. There is no build step.

## Add gallery photos

Add your image files to a folder such as `images/`, then edit the entries in `gallery.js`. Give each photo a unique ID, a title, a relative `src` such as `images/quiet-shore.jpg`, and descriptive `alt` text. The first three entries appear on the home page and the full list appears in the print shop. Empty image paths display placeholder artwork.

## Demo behavior

- Sign-up checks for matching passwords and case-insensitive usernames within the current browser. Demo accounts are browser-local, with salted password hashes, and sign-in state lasts for the browser session. Use sample information and a password you do not use elsewhere.
- The contact form opens an email draft. Replace the sample contact address and phone number in `contact.html` before use.
- Print pricing adds the paper price to the print size price. A3 is $40 and A2 was chosen for the $75 option. Glossy adds $5 and matte adds $10. Pickup has no delivery charge.
- Cash on delivery uses sample fees from `orders.js` and requires a Lebanese governorate and approximate location. Address validation and live delivery pricing can be integrated later.
- Orders are saved in the current browser. The demo does not submit orders to a merchant or process payments.
