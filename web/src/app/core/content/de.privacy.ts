import { LegalText } from '@core/models/legal-text';

export const DE_PRIVACY: LegalText = {
  title: 'Datenschutz',
  sections: [
    {
      title: 'Verantwortlicher',
      paragraphs: ['Ahmad Hijazi'],
      links: [{ label: 'ahmadhijazi_me@hotmail.com', url: 'mailto:ahmadhijazi_me@hotmail.com' }],
    },
    {
      title: 'Das Wichtigste in Kürze',
      paragraphs: [
        'Diese Website setzt keine Cookies und verwendet weder Analyse- noch Werbedienste. Schriften und Bilder liegen auf der Website selbst und werden nicht von anderen Anbietern geladen. Personenbezogene Daten werden nur verarbeitet, soweit es für die Auslieferung der Website oder die Beantwortung einer Nachricht nötig ist.',
      ],
      links: [],
    },
    {
      title: 'Hosting bei Cloudflare',
      paragraphs: [
        'Diese Website wird von Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA, ausgeliefert. Beim Aufruf einer Seite verarbeitet Cloudflare technisch notwendige Verbindungsdaten: IP-Adresse, Datum und Uhrzeit, aufgerufene Adresse, zuvor besuchte Seite, sofern der Browser sie übermittelt, sowie Angaben zu Browser und Betriebssystem.',
        'Ohne diese Daten kann die Website nicht angezeigt und nicht vor Angriffen geschützt werden. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt im sicheren und zuverlässigen Betrieb der Website. Ich selbst speichere keine Zugriffsprotokolle. Cloudflare speichert die Daten nur so lange, wie es für diese Zwecke erforderlich ist.',
        'Cloudflare verarbeitet die Daten in meinem Auftrag auf Grundlage eines Vertrags zur Auftragsverarbeitung nach Art. 28 DSGVO. Dabei können Daten in die USA übertragen werden. Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert, für das ein Angemessenheitsbeschluss der EU-Kommission besteht (Art. 45 DSGVO). Ergänzend gelten die Standardvertragsklauseln der EU-Kommission.',
      ],
      links: [
        { label: 'Datenschutzerklärung von Cloudflare', url: 'https://www.cloudflare.com/privacypolicy/' },
        {
          label: 'Vertrag zur Auftragsverarbeitung von Cloudflare',
          url: 'https://www.cloudflare.com/cloudflare-customer-dpa/',
        },
      ],
    },
    {
      title: 'Meldung von Verbindungsfehlern',
      paragraphs: [
        'Cloudflare nutzt „Network Error Logging“. Manche Browser merken sich dafür bis zu sieben Tage lang eine Meldeadresse und senden Cloudflare einen kurzen technischen Bericht, wenn die Website nicht erreichbar ist. Er enthält zum Beispiel die aufgerufene Adresse und die Art des Fehlers. Die IP-Adresse wird nach Angaben von Cloudflare nur verwendet, um Netz und ungefähre Region zu bestimmen, und nicht gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt darin, Störungen zu erkennen.',
      ],
      links: [
        {
          label: 'Network Error Logging bei Cloudflare (englisch)',
          url: 'https://developers.cloudflare.com/network-error-logging/',
        },
      ],
    },
    {
      title: 'Kontakt per E-Mail',
      paragraphs: [
        'Wer mir eine E-Mail schreibt, übermittelt mir seine E-Mail-Adresse und den Inhalt der Nachricht. Ich verwende diese Daten nur, um die Anfrage zu bearbeiten, und lösche sie, sobald sie dafür nicht mehr nötig sind und keine gesetzlichen Aufbewahrungspflichten bestehen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO, bei Anfragen zu einem Vertrag Art. 6 Abs. 1 lit. b DSGVO.',
        'Mein Postfach liegt bei Outlook.com, einem Dienst von Microsoft. Microsoft verarbeitet die Nachrichten daher ebenfalls, möglicherweise auch in den USA.',
      ],
      links: [
        {
          label: 'Datenschutzerklärung von Microsoft',
          url: 'https://www.microsoft.com/de-de/privacy/privacystatement',
        },
      ],
    },
    {
      title: 'Links zu anderen Websites',
      paragraphs: [
        'Die Links zu anderen Websites, zum Beispiel zu LinkedIn, GitHub und Instagram, sind einfache Verweise. Erst beim Anklicken werden Daten an den jeweiligen Anbieter übertragen, für die dessen Datenschutzerklärung gilt.',
      ],
      links: [],
    },
    {
      title: 'Rechte der betroffenen Personen',
      paragraphs: [
        'Betroffene Personen haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Eine Nachricht an die oben genannte E-Mail-Adresse genügt.',
      ],
      links: [],
    },
    {
      title: 'Widerspruchsrecht',
      paragraphs: [
        'Betroffene Personen können der Verarbeitung ihrer Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO jederzeit aus Gründen widersprechen, die sich aus ihrer besonderen Situation ergeben (Art. 21 DSGVO).',
      ],
      links: [],
    },
    {
      title: 'Beschwerde bei der Aufsichtsbehörde',
      paragraphs: [
        'Betroffene Personen können sich bei einer Datenschutzaufsichtsbehörde beschweren (Art. 77 DSGVO). Für Sachsen zuständig ist:',
        'Sächsische Datenschutz- und Transparenzbeauftragte\nMaternistraße 17\n01067 Dresden',
      ],
      links: [{ label: 'www.datenschutz.sachsen.de', url: 'https://www.datenschutz.sachsen.de/' }],
    },
    {
      title: 'Stand',
      paragraphs: ['Dezember 2026'],
      links: [],
    },
  ],
};
