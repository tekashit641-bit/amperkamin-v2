# Stripe-Rechtstexte (für die spätere Online-Zahlung)

Diese Absätze wurden am 2026-12-08 aus den Rechtstexten entfernt, weil der Shop vorerst nur Banküberweisung anbietet.
Beim Wiedereinschalten der Online-Zahlung (`onlinePayment: true` in `assets/shop-config.js`) wieder einfügen.

## agb.html – Abschnitt 3 (nach 3.3 einfügen, folgende Punkte neu nummerieren)

```html
<p>3.4 Bei <strong>Online-Zahlung</strong> wird der Kunde anschließend zur Zahlungsseite unseres Zahlungsdienstleisters Stripe geleitet. Der Vertrag kommt mit unserer Auftragsbestätigung per E-Mail, spätestens mit dem Versand der Ware zustande.</p>

```

## agb.html – Abschnitt 5.1 (Zahlungsarten mit Stripe)

```html
<p>5.1 Im Shop stehen folgende Zahlungsarten zur Verfügung:</p>
    <ul>
      <li><strong>Online-Zahlung über Stripe</strong> (z. B. Kreditkarte, Apple Pay, Google Pay, Klarna – die verfügbaren Zahlungsmittel werden im Bestellvorgang angezeigt). Die Abwicklung erfolgt über die Stripe Payments Europe Ltd., Dublin, Irland. Die Belastung erfolgt mit Abschluss der Bestellung.</li>
      <li><strong>Vorkasse per Banküberweisung.</strong> Wir teilen Ihnen unsere Bankverbindung per E-Mail mit. Bitte geben Sie die Angebotsnummer als Verwendungszweck an. Die Ware wird nach Zahlungseingang geliefert.</li>
    </ul>

```

## datenschutz.html – eigener Abschnitt „Online-Zahlung mit Stripe“ (nach „Bestellungen“ einfügen)

```html
<h2>4. Online-Zahlung mit Stripe</h2>
    <p>Für Online-Zahlungen nutzen wir den Zahlungsdienst der Stripe Payments Europe Ltd., 1 Grand Canal Street Lower, Grand Canal Dock, Dublin, D02 H210, Irland. Wählen Sie diese Zahlungsart, werden Ihr Name, Ihre E-Mail-Adresse, Telefonnummer, Lieferadresse, die bestellten Produkte und der Betrag an Stripe übermittelt. Ihre Zahlungsdaten (z. B. Kartennummer) geben Sie direkt im Zahlungsformular von Stripe ein; sie werden nicht auf unserer Website gespeichert. Stripe kann Daten auch in den USA verarbeiten; Grundlage sind der Angemessenheitsbeschluss (EU-US Data Privacy Framework) und Standardvertragsklauseln.</p>
    <p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Zur Betrugsprävention verarbeitet Stripe zudem in eigener Verantwortung Gerätedaten. Weitere Informationen: <a href="https://stripe.com/de/privacy" target="_blank" rel="noopener">stripe.com/de/privacy</a>.</p>

```

## datenschutz.html – Abschnitt „Externe Dienste“: Satz mit Stripe

Auf der Kassenseite laden wir außerdem Programmbibliotheken von cdnjs (Cloudflare, Inc.) und von Stripe.
```
