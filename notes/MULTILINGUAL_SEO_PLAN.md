# Plan pentru suport multilingv și SEO

## Limbi

Site-ul va suporta trei limbi:

- Română: `/ro`
- Engleză: `/en`
- Franceză: `/fr`

## Structura rutelor

Se folosește un segment dinamic `[lang]`:

```text
app/
├── [lang]/
│   ├── layout.tsx
│   ├── page.tsx
│   └── dictionaries/
│       ├── ro.json
│       ├── en.json
│       └── fr.json
└── components/
```

`[lang]` poate avea valorile `ro`, `en` sau `fr`.

## Traduceri

Fiecare fișier JSON conține aceleași chei, dar valori traduse:

```json
{
  "nav": {
    "home": "Acasă",
    "about": "Despre noi",
    "services": "Servicii",
    "gallery": "Galerie",
    "contact": "Contact"
  },
  "about": {
    "title": "Despre noi",
    "description": "Suntem un atelier de broderie tradițională."
  }
}
```

Cheile trebuie să rămână identice în `ro.json`, `en.json` și `fr.json`; se schimbă doar textele.

Componentele rămân comune tuturor limbilor. Ele folosesc textul din dicționar, de exemplu `dict.about.title`, în loc să conțină traduceri duplicate.

## SEO

URL-urile separate sunt bune pentru SEO deoarece Google poate indexa fiecare limbă separat:

```text
/ro -> pagina în română
/en -> pagina în engleză
/fr -> pagina în franceză
```

Pentru fiecare limbă trebuie configurate ulterior:

- `title` și `description` locale
- atributul HTML `lang` corect: `ro`, `en` sau `fr`
- linkuri `hreflang` între versiunile aceleiași pagini
- URL `canonical` pentru fiecare versiune
- sitemap cu toate rutele
- metadata Open Graph localizată, dacă este necesar

## Ordinea implementării

1. Termină structura homepage-ului în română.
2. Separă secțiunile în componente reutilizabile.
3. Mută pagina sub `app/[lang]/page.tsx`.
4. Creează `ro.json`, `en.json` și `fr.json`.
5. Înlocuiește textele scrise direct în componente cu valori din dicționare.
6. Adaugă selectorul de limbă în navbar.
7. Configurează metadata și SEO pentru fiecare limbă.
8. Configurează exportul static astfel încât rutele `/ro`, `/en` și `/fr` să fie generate la build.

## Recomandare

Nu crea câte un `AboutSection` sau câte un `Navbar` pentru fiecare limbă. Păstrează componentele comune și schimbă doar textele prin dicționare.
