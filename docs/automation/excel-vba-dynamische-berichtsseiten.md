---
title: "Excel VBA: Dynamische Berichtsseiten"
description: "Seitenzahl einmal aus Excel-Rohdaten lesen, an ein VBA-Modul übergeben und den Bericht passend aufbauen."
---

Die Berichtsvorlage reserviert Platz für ein Kapitel, bevor sie die fertige Auswertung übernimmt. Sobald die Rohdaten nicht mehr immer zwei Seiten ergeben, braucht der Ablauf eine verlässliche Seitenzahl vor dem Kopieren.

**Empfehlung:** Wenn die Rohdatei die endgültige Zahl der Berichtsseiten bereits kennt, liest die Berichtsvorlage sie einmal und übergibt denselben Wert an die Auswertungsmappe. Wenn erst die Auswertung die endgültige Zahl kennt, bekommt das Modul einen Vorbereitungsschritt, der sie zurückgibt.

## Drei Ansätze

| Ansatz | Ablauf | Wann sinnvoll? |
| --- | --- | --- |
| **1. Vorlage liest und übergibt (empfohlen)** | Rohmappe einmal öffnen → Seitenzahl lesen und prüfen → Auswertung mit Seitenzahl und offener Rohmappe aufrufen → reservieren und kopieren. | Die Zahl steht bereits fest. Wenig Umbau und nur ein Öffnen der Rohdatei. |
| **2. Auswertung bereitet vor und meldet zurück** | Vorlage ruft `TemperaturVorbereiten` auf → Auswertung liest die Rohdaten und erstellt den Ausgabebereich → Funktion meldet Seitenzahl und Bereich zurück → Vorlage reserviert und kopiert. | Die Auswertung bestimmt das Layout oder soll weiterhin allein Eigentümerin des Rohdatenimports sein. |
| **3. Metadaten separat ablegen** | Rohdatenexport schreibt zusätzlich eine kleine CSV oder JSON mit Seitenzahl und Export-ID; die Vorlage liest zuerst diese Datei. | Die Rohmappe ist groß und die Seitenzahl wird merklich früher benötigt. Nur sinnvoll, wenn der Export beide Dateien konsistent erzeugt. |

## Ansatz 1: Zahl einmal lesen, dann weitergeben

1. In der Rohmappe einen **arbeitsmappenweiten Namen** `Report_PageCount` für die einzelne Zelle anlegen. So kann sich die Zelladresse ändern, ohne dass VBA angepasst werden muss. Die Zahl muss beim Aufruf aktuell sein. Bei einer Formel aus den Rohdaten vorher gezielt neu berechnen oder einen verlässlich gespeicherten Wert exportieren.
2. Die Rohmappe in derselben Excel-Instanz einmal öffnen oder die bereits geöffnete Mappe anhand ihres vollständigen Pfads wiederverwenden. Bei einer neu geöffneten Rohmappe reichen normalerweise `ReadOnly:=True` und `UpdateLinks:=0`, sofern die Seitenzahl keine Aktualisierung externer Verknüpfungen voraussetzt.
3. Auswertung explizit per `Application.Run` aufrufen. Den vorhandenen automatischen Start der Auswertung, falls vorhanden, aus dieser Kette herausnehmen, damit sie nicht zu früh oder doppelt läuft. Keine Zustandsübergabe über `ActiveWorkbook`, globale Variablen oder Eingabezellen in der Auswertung.
4. Erst nach erfolgreicher Vorbereitung den Platz im Bericht reservieren und den vereinbarten Ausgabebereich kopieren. Muss der Platz technisch schon vor der Auswertung reserviert werden, erst den Zähler prüfen und die Reservierung bei Fehler wieder entfernen.
5. Nur die Mappen schließen, die dieser Ablauf selbst geöffnet hat. Einen Fehler der Auswertung im aufgerufenen Makro abfangen und als Ergebnis zurückgeben.

### VBA-Skizze

Die Beispielroutine erhält zwei bereits geöffnete Mappen. Das Auswertungsmakro liegt als öffentliche Funktion `TemperaturVorbereiten` in einem Standardmodul der Auswertungsmappe. Es nimmt `ByVal wbRoh As Workbook` und `ByVal seiten As Long` entgegen, baut den Ausgabebereich auf und gibt bei Erfolg einen leeren String zurück, bei Fehler eine Meldung. Die letzten beiden Aufrufe stehen für die vorhandenen, noch anzupassenden Routinen der Berichtsvorlage.

```vb
Private Sub TemperaturKapitel(ByVal wbRoh As Workbook, ByVal wbAuswertung As Workbook)
    Dim seiten As Long
    Dim ergebnis As String

    seiten = Berichtsseiten(wbRoh)
    ergebnis = CStr(Application.Run( _
        "'" & Replace(wbAuswertung.Name, "'", "''") & "'!TemperaturVorbereiten", _
        wbRoh, seiten))
    If Len(ergebnis) <> 0 Then
        Err.Raise vbObjectError + 101, "TemperaturKapitel", ergebnis
    End If

    KapitelplatzReservieren ThisWorkbook, seiten
    KapitelKopieren wbAuswertung, ThisWorkbook, seiten
End Sub

Private Function Berichtsseiten(ByVal wbRoh As Workbook) As Long
    Dim zelle As Range
    Dim wert As Variant
    Dim zahl As Double
    Const MAX_SEITEN As Long = 100 ' An das Berichtslayout anpassen

    On Error GoTo Ungueltig
    Set zelle = wbRoh.Names("Report_PageCount").RefersToRange
    If zelle.CountLarge <> 1 Then GoTo Ungueltig
    wert = zelle.Value2
    If IsError(wert) Or IsEmpty(wert) Then GoTo Ungueltig
    If Not IsNumeric(wert) Then GoTo Ungueltig
    zahl = CDbl(wert)
    If zahl < 1 Or zahl > MAX_SEITEN Or zahl <> Fix(zahl) Then GoTo Ungueltig
    Berichtsseiten = CLng(zahl)
    Exit Function

Ungueltig:
    Err.Raise vbObjectError + 100, "Berichtsseiten", _
        "Report_PageCount fehlt oder enthält keine gültige Seitenzahl."
End Function
```

## Seitenzahl und Kopierbereich getrennt behandeln

- **Feste Seitenblöcke:** Zwei Seiten durch `seiten` ersetzen. Die benötigten Zeilen aus fest definiertem Kopf und Zeilen pro Block berechnen. Deckblatt oder Anhänge nur einrechnen, wenn sie zu diesem Kapitel gehören.
- **Variables Layout:** Neben der Seitenzahl den tatsächlichen Ausgabebereich übergeben, zum Beispiel per Blattname und Zelladresse. Die Seitenzahl allein sagt nicht, wie viele Zeilen kopiert werden müssen.
- **Druckseiten:** Ein Druckbereich bestimmt, *was* gedruckt wird, nicht automatisch, *auf wie vielen Seiten*. Falls Excel beim Drucken umbricht, die Ausgabe mit den tatsächlichen Druckeinstellungen prüfen. Die von den Rohdaten gelieferte Zahl darf nur dann für die Reservierung verwendet werden, wenn sie dieselben Seiten zählt wie die Berichtsvorlage.

## Kurztest für den Umbau

| Testfall | Erwartung |
| --- | --- |
| 1, 2 und 5 Seiten | Genau diese Zahl wird in beiden Mappen verwendet; das folgende Kapitel rutscht korrekt nach. |
| Zelle fehlt, leer, Fehlerwert, 0, 2,5 oder über dem Maximum | Verständliche Meldung; keine leeren Seiten werden reserviert. |
| Auswertung scheitert oder Kopieren bricht ab | Keine halbfertigen Änderungen im Bericht zurücklassen. |
| Zwei Durchläufe nacheinander (5, dann 1) | Keine alte Seitenzahl und keine übrigen Blöcke. |

Für den ersten Umbau reicht Ansatz 1: bestehende Rohdatenlogik behalten, die feste Seitenzahl durch den einmal gelesenen Wert ersetzen und mit fünf Seiten testen. Wenn die Auswertung später selbst über den Seitenumbruch entscheidet, auf Ansatz 2 wechseln.

## Referenzen

- [Microsoft Learn: Application.Run](https://learn.microsoft.com/en-us/office/vba/api/excel.application.run)
- [Microsoft Learn: Workbooks.Open](https://learn.microsoft.com/en-us/office/vba/api/excel.workbooks.open)
- [Microsoft Learn: Range.Value2](https://learn.microsoft.com/en-us/office/vba/api/excel.range.value2)
- [Microsoft Learn: PageSetup.PrintArea](https://learn.microsoft.com/de-de/office/vba/api/excel.pagesetup.printarea)
