# Team Jankowski — 2027 refresh

Modernizacja strony jankowski.team. Ten sam układ i treści, nowa warstwa wizualna: jasny motyw domyślnie + przełącznik trybu ciemnego.

## Podgląd

```bash
cd jankowski-2027
python3 -m http.server 8000
```

Otwórz `http://localhost:8000` (na Windows: zwykły podgląd `index.html` też działa).

## Pliki

- `index.html` — strona główna
- `gallery.html` — pełna galeria z lightboxem
- `styles.css` — system wizualny, motywy jasny/ciemny, responsywność
- `main.js` — przełącznik motywu, menu mobilne, animacje, marquee, lightbox
- `img/`, `img2/` — oryginalne zdjęcia realizacji (skopiowane z obecnej strony)
- `favicon.ico`

Oryginał (HTML/CSS/JS sprzed modernizacji) leży obok w `../jankowski-original/`.

## Motywy

- Domyślnie jasny (zgodnie z obecną stroną).
- Przełącznik w nagłówku zapisuje wybór w `localStorage` (`tj-theme`).
- Wszystkie kolory są zmiennymi CSS w `:root` oraz `[data-theme="dark"]` w `styles.css`.
- Bez migotania przy wczytywaniu: mały skrypt w `<head>` ustawia motyw przed renderowaniem.

## Co zostało unowocześnione

- Nowa typografia (Space Grotesk + Instrument Sans + IBM Plex Mono) z polskimi znakami.
- Hero pełnoekranowe z animacją, nagłówek z numeracją sekcji.
- Karty usług, przewijana galeria (marquee), cytat, sekcja kontaktu z `tel:`.
- Motyw ciemny, animacje wejścia, wsparcie `prefers-reduced-motion`.
- Galeria z lightboxem (klawiatura: ← → Esc).
- Poprawione SEO: canonical, Open Graph, poprawiony JSON-LD (`PostalAddress`, bez błędu składni).

## Publikacja na GitHub Pages

Wgraj zawartość tego folderu do repozytorium i włącz GitHub Pages (Settings → Pages). Strona jest statyczna — bez build-stepu.
