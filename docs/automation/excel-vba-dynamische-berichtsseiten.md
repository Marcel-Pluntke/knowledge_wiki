---
title: "Excel VBA: Dynamische Berichtsseiten"
description: "Die Rohdatei bleibt über Modul 2 auswählbar. Drei Abläufe zeigen, wie die Berichtsvorlage die richtige Seitenzahl erhält."
---

## Ausgangslage

1. Die **Berichtsvorlage** liest die feste `2` aus einem versteckten Blatt und plant zwei Seiten für das Temperaturkapitel ein.
2. Erst danach startet die **Temperaturauswertung (Modul 2)**. Dort wird die Rohdaten-Excel über einen Dateiauswahldialog ausgewählt, geöffnet und ausgewertet.
3. Aus der Auswertung werden bisher immer die **ersten zwei Seiten** in den Bericht kopiert. In der Rohdaten-Excel steht die korrekte Seitenzahl bereits in einer Zelle.

**Entscheidend:** Vor dem Dateidialog kennt der Bericht die richtige Zahl noch nicht. Der Dialog kann in Modul 2 bleiben. Entweder wird die endgültige Reservierung nach hinten verschoben oder eine vorläufige Reservierung später korrigiert.

## Ablaufdiagramm: Ist-Zustand und drei Lösungen

![Ist-Zustand und drei Lösungen: A reserviert nach der Vorbereitung, B zwischen Dateiauswahl und Auswertung, C korrigiert die vorläufige Reservierung](../diagrams/excel-vba-berichtsseiten/ablaeufe.svg)

| Lösung | Wann wird reserviert? | Wann passt sie? |
| --- | --- | --- |
| **A · Vorbereiten, dann reservieren** | Nach Auswahl und erfolgreicher Auswertung, vor dem Kopieren. | **Meine Empfehlung**, wenn nur das Kopieren auf einen vorbereiteten Zielbereich angewiesen ist. |
| **B · Reservieren vor der Auswertung** | Nach Auswahl und Lesen der Zahl, aber vor der eigentlichen Auswertung. | Wenn die Auswertung den bereits eingeplanten Zielbereich braucht. |
| **C · Vorläufig reservieren und korrigieren** | Zwei Seiten wie bisher vor dem Dialog, danach auf die echte Zahl korrigieren. | Nur wenn der frühe Planungsschritt nicht verschoben werden kann. |

## A · Vorbereiten, dann reservieren (empfohlen)

**Modul 2** behält den bestehenden Explorer-Dialog, öffnet die gewählte Rohdatei einmal und liest sofort die Seitenzahl `N`, etwa aus dem arbeitsmappenweiten Namen `Report_PageCount`. Es prüft, dass `N` eine positive ganze Zahl innerhalb einer sinnvollen Obergrenze ist. Dann wertet es die Rohdaten aus und gibt `N` sowie Blattname und Adresse des fertigen Ausgabebereichs an die Vorlage zurück. Das bisherige Kopieren in den Bericht wird aus diesem Schritt herausgelöst.

**Berichtsvorlage:** Erst bei erfolgreicher Rückgabe mit `N` statt mit der festen `2` planen. Anschließend den tatsächlich vorbereiteten Bereich übernehmen. Falls die bestehende Planungsroutine zwingend aus dem versteckten Blatt liest, kann sie dort vor dem Planungslauf den validierten Wert erhalten. Wo möglich, ist `N` als Parameter besser: Das verhindert, dass ein alter Wert beim nächsten Lauf wiederverwendet wird. Die feste `2` darf kein stiller Ersatz für fehlende Metadaten sein.

### VBA-Skizze für die Schnittstelle

`wbAuswertung` ist die bereits geöffnete Temperaturmappe in derselben Excel-Instanz. `TemperaturVorbereiten` ist eine öffentliche Funktion in deren Standardmodul. Sie gibt bei Erfolg `Array("OK", N, Blattname, Adresse)` zurück, bei Abbruch `Array("ABBRUCH")`, bei einem intern abgefangenen Fehler `Array("FEHLER", Meldung)`. Datei-Auswahl, Auswertung und Berichtsfunktionen bleiben projektspezifisch.

```vb
Private Sub TemperaturKapitel(ByVal wbAuswertung As Workbook)
    Dim ergebnis As Variant
    Dim quelle As Range
    Dim seiten As Long

    ergebnis = Application.Run("'" & Replace(wbAuswertung.Name, "'", "''") _
        & "'!TemperaturVorbereiten")

    Select Case CStr(ergebnis(0))
        Case "ABBRUCH": Exit Sub
        Case "FEHLER": Err.Raise vbObjectError + 101, , CStr(ergebnis(1))
        Case "OK"
            seiten = CLng(ergebnis(1)) ' In Modul 2 bereits geprüft
        Case Else
            Err.Raise vbObjectError + 102, , "Unbekannter Auswertungsstatus."
    End Select

    Set quelle = wbAuswertung.Worksheets(CStr(ergebnis(2))) _
        .Range(CStr(ergebnis(3)))
    KapitelplatzReservieren ThisWorkbook, seiten
    KapitelKopieren quelle, ThisWorkbook
End Sub
```

Die beiden letzten Aufrufe stehen für vorhandene oder anzupassende Routinen. In der produktiven Vorlage Reservieren und Kopieren gemeinsam absichern: Bei einem Fehler nur die für diesen Lauf angelegte Reservierung und angefangene Ausgabe zurücknehmen. Die Auswertungsmappe offen halten, bis kopiert wurde. Falls die Auswertung heute beim Öffnen automatisch startet, den Berichtslauf stattdessen kontrolliert über die neue Funktion starten, damit die Verarbeitung nicht doppelt läuft.

## B · Reservieren vor der Auswertung

Modul 2 wird in zwei Aufrufe aufgeteilt: `TemperaturDateiWaehlen` öffnet die Rohdatei und liefert `N` plus eine eindeutige Referenz auf den Lauf. Die Vorlage plant `N` Seiten ein und ruft dann `TemperaturAuswerten` auf. Dieser Aufruf nutzt dieselbe offene Rohmappe, ohne erneut einen Dialog zu zeigen, und meldet den Ausgabebereich zurück. Danach wird kopiert.

Die Rohmappe anhand des vollständigen Pfads oder über eine eindeutige Lauf-ID zuordnen, nicht über `ActiveWorkbook`. Die Laufdaten bei Abbruch, Fehler oder Erfolg zurücksetzen; nur selbst geöffnete Mappen schließen. Hat der Bericht schon reserviert und die Auswertung schlägt fehl, muss er die neu angelegte Reservierung wieder entfernen.

## C · Vorläufig reservieren und später korrigieren

Die Vorlage behält ihre frühe Zwei-Seiten-Planung als **Platzhalter**. Modul 2 liest und prüft `N` wie bei A. Noch vor dem Kopieren vergrößert oder verkleinert die Vorlage das reservierte Kapitel um `N − 2`: bei `N = 5` drei Seiten ergänzen, bei `N = 1` eine überschüssige reservierte Seite entfernen. Betroffene Folgekapitel und Seitenumbrüche danach neu planen. Keine bereits befüllten Seiten eines anderen Kapitels löschen.

Bei Abbruch oder Lesefehler die vorläufigen Änderungen zurücknehmen. Diese Variante ist am fehleranfälligsten, weil die Vorlage zuerst mit einer bewusst falschen Zahl planen und später zuverlässig korrigieren können muss.

## Die zweite feste Zwei ebenfalls entfernen

- **Reservierung:** `N` an die Planungsroutine geben oder den bisherigen Eintrag im versteckten Blatt vor der endgültigen Planung mit `N` befüllen.
- **Kopieren:** Nicht nur die Reservierung anpassen. Bei gleich hohen Seitenblöcken `N` Blöcke berechnen; bei variablem Layout den tatsächlichen Ausgabebereich aus Modul 2 übernehmen. `N` ist die Anzahl der Berichtsseiten, nicht automatisch die Zahl der Excel-Zeilen.
- **Prüfen:** Mit 1, 2 und 5 Seiten testen. Bei 5 müssen auch Seiten 3 bis 5 ankommen und das Folgekapitel muss richtig beginnen. Anschließend 5 → 1 im selben Excel testen, dann Dialogabbruch, fehlende oder ungültige Seitenzahl und einen Kopierfehler. Nichts darf vom vorherigen Lauf stehen bleiben.

## Referenzen

- [Microsoft Learn: Dateiauswahl über Application.FileDialog](https://learn.microsoft.com/en-us/office/vba/api/excel.application.filedialog)
- [Microsoft Learn: Makroaufruf und Rückgabewert mit Application.Run](https://learn.microsoft.com/en-us/office/vba/api/excel.application.run)
- [Microsoft Learn: Zellwert mit Range.Value2 lesen](https://learn.microsoft.com/en-us/office/vba/api/excel.range.value2)
