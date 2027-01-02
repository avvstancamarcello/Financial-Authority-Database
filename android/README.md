# App Android nativa (Kotlin + Compose)

Questa directory contiene la prima versione Android nativa del progetto, separata dal codice web.

## Requisiti

- Android Studio recente (Koala o successivo)
- JDK 17
- Android SDK 35

## Stack

- Kotlin
- Jetpack Compose + Material 3
- Navigation Compose
- DataStore Preferences
- Dataset locali in `app/src/main/assets`

## Dataset integrati (offline)

- `app/src/main/assets/financial_authorities_database.json`
- `app/src/main/assets/data/international_financial_institutions.json`
- `app/src/main/assets/data/international_institutions_categories.json`
- `app/src/main/assets/data/international_institutions_types.json`
- `app/src/main/assets/data/international_institutions_i18n.json`

## Collegamenti di verifica nella schermata iniziale

Sotto i campi Paese/Country e Authority sono disponibili due pulsanti:

- **Verifica Avvocati / Verify Lawyers** apre `https://www.amevfirenze.it/barpedia/`.
- **Verifica Bancaria / Banking Safety** apre la sezione delle slide nella pagina
  `https://www.amevfirenze.it/tutela-attiva-risparmio/index.html#esame-preventivo-title`,
  con il documento ricercabile in 11 lingue.

I collegamenti si aprono nel browser o nell'app web associata dal dispositivo.
Non installano automaticamente una PWA e non incorporano le pagine nell'APK:
per caricarla occorre una connessione, salvo eventuali copie offline gestite dal browser.
Le etichette seguono la lingua IT/EN; i pulsanti vanno a capo sugli schermi stretti.
La versione Android con questi accessi e' **1.1.7**, `versionCode = 4`.
Per aggiornare un'installazione esistente senza disinstallarla, firmare l'APK con
lo stesso keystore originale; la chiave debug generata su un altro computer non e' equivalente.

## Struttura dei sorgenti

- `data/`: parser JSON, repository, preferenze
- `domain/`: modelli normalizzati
- `navigation/`: route e scaffold principale
- `ui/`: schermate Compose (countries, international, search, favorites, about)

## Build e test

Dalla cartella `android/`:

```bash
gradle :app:assembleDebug
gradle :app:testDebugUnitTest
```

## Apertura in Android Studio

- Aprire la cartella `/home/runner/work/Financial-Authority-Database/Financial-Authority-Database/android`
- Usare JDK 17
- Installare Android SDK 35 quando richiesto dall'IDE
- Attendere il completamento del sync Gradle prima di eseguire build o run

## APK di debug

Dopo una build debug riuscita, l'APK installabile si trova in:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Per una release firmata finale, generare il pacchetto da Android Studio con la normale procedura di firma.

## Note ambiente CI/sandbox

In ambiente sandbox senza plugin Android scaricabili da repository remoti, la build completa può non partire.
Il progetto resta comunque strutturato per Android Studio con file Gradle e sorgenti compilabili in un ambiente Android completo.
In particolare, il primo sync richiede accesso ai repository Maven Google/Android (`dl.google.com`) oltre a Maven Central.
