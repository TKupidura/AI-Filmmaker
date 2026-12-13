# AI Film Academy

Prywatny projekt edukacyjny, od podstaw, w języku polskim. Bez brandingu agencyjnego. Repozytorium jest publiczne; osobiste notatki i postępy pozostają w pamięci przeglądarki.

## Uruchomienie

**Lokalnie:** pobierz ZIP z zakładki Code, rozpakuj cały katalog i otwórz index.html w Safari lub Chrome. Nie potrzeba npm, serwera, konta ani klucza API. Gdy przeglądarka ogranicza pamięć stron file://, można uruchomić lokalny serwer: w Terminalu przejdź do katalogu projektu i wykonaj python3 -m http.server 8000 (jeśli Python 3 jest zainstalowany), następnie otwórz http://localhost:8000. Korzystaj z jednego adresu, ponieważ pamięć przeglądarki jest zależna od pochodzenia strony.

**GitHub Pages:** w Settings → Pages wybierz Deploy from a branch, main, /(root) i Save. Docelowy adres: https://tkupidura.github.io/AI-Filmmaker/. Publikacja wymaga włączenia Pages w ustawieniach repozytorium. Nie jest to prywatna, chroniona hasłem strona.

## Zakres wersji 1.0

- 6 etapów, 16 modułów i 107 krótkich lekcji z teorią, zastosowaniem, ćwiczeniem, kontrolą rezultatu oraz przejściem do kolejnej lekcji.
- 19 rodzajów symulatorów i ćwiczeń interaktywnych, 16 sprawdzianów po 3 pytania, wizualny storyboard, 20 technik kreatywnych.
- Pięć projektów: perfumy, produkt, samochód, sport, spot wizerunkowy.
- Polskie prompty, słownik, źródła inspiracji, bank pomysłów, notatki, kalkulator i rejestr kosztów.
- Trzy oryginalne plansze PNG i 10-sekundowy metronom WAV generowane w przeglądarce do pobrania bez płatnych usług.
- Zapis lokalny, eksport i import postępów wraz ze storyboardem.

Wszystkie interaktywne demonstracje są edukacyjne. Makiety nie są zrzutami aktualnych wersji komercyjnych programów; nie są też symulatorami pełnej optyki 3D. Kurs wykorzystuje DaVinci Resolve Free; instrukcje i nazwy funkcji mogą się różnić między wersjami. Przed płatną generacją sprawdź aktualną cenę, limit i licencję. Wariant bezpłatny: animacja obrazów, symulacje oraz legalne materiały ćwiczeniowe. Nie ma połączenia z API generatorów.

## Struktura plików

- index.html – szkielet aplikacji
- style.css – responsywny interfejs
- course-a.js – moduły 1–6
- course-b.js – moduły 7–11
- course-c.js – moduły 12–16
- labs.js – symulatory
- practice.js – sprawdziany, plansze, audio, storyboard, techniki kreatywne
- app.js – nawigacja, postęp, notatki, projekty, biblioteka, studio i budżet

Treść lekcji ma format: tytuł | co to jest | dlaczego | instrukcja/ćwiczenie | kryterium | identyfikator symulatora. Każdy wiersz to jedna lekcja. Zachowuj istniejące identyfikatory (numer modułu i lekcji), aby nie utracić powiązania z zapisanym postępem. Przy zmianie kolejności należy wprowadzić migrację danych.

## Standard dalszego rozwoju

1. Nie używaj pojęcia lub funkcji, zanim zostały wyjaśnione.
2. Każda lekcja zawiera zrozumiałe wyjaśnienie, po co coś robimy, instrukcję, kryterium rezultatu i nawiązanie do dalszego zadania.
3. Każda animacja zawiera instrukcję i wyjaśnienie jej efektu.
4. Prompty wyłącznie po polsku; angielskie etykiety interfejsu programu z polskim tłumaczeniem.
5. Najpierw wariant bezpłatny. Opcjonalny limit 200 zł jest planistyczny, nie jest obowiązkowym wydatkiem.
6. Zrzuty rzeczywistych interfejsów należy zweryfikować dla konkretnej wersji programu. Nie zastępuj ich nieoznaczoną makietą.

## Stan weryfikacji

Sprawdzono składnię JavaScript, strukturę programu i odwołania do symulatorów. Wymagane są jeszcze testy w rzeczywistej przeglądarce i potwierdzenie publikacji Pages. Materiały są pierwszym, zwartym wydaniem kursu; poszczególne instrukcje można rozwijać w kolejnych wersjach.
