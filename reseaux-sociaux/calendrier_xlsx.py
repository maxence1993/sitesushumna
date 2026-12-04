"""Fabrique calendrier.xlsx à partir de calendrier.json.
Lancer : python3 reseaux-sociaux/calendrier_xlsx.py"""
import json, os
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side

ICI = os.path.dirname(os.path.abspath(__file__))
C = json.load(open(os.path.join(ICI, 'calendrier.json'), encoding='utf-8'))
COUL = {'Carrousel': 'D9A73B', 'Réel': '8C2A36', 'Publication': '5F8F6B', 'Photo': '5C4330'}

wb = Workbook()
ws = wb.active
ws.title = 'Programme'
entetes = ['Semaine', 'Thème', 'Date', 'Heure', 'Type', 'Contenu', 'Fichier', 'À faire avant', 'Légende (à copier)', 'Publié ✓']
ws.append(entetes)
for c in ws[1]:
    c.font = Font(bold=True, color='FFFFFF')
    c.fill = PatternFill('solid', fgColor='87601A')
    c.alignment = Alignment(vertical='center', wrap_text=True)
fin = Side(style='thin', color='E6D5B5')
for x in C:
    ws.append([x['semaine'], x['theme'], x['jour'], x['heure'], x['type'], x['titre'], x['fichier'], x['a_faire'], x['legende'], ''])
    r = ws.max_row
    for c in ws[r]:
        c.alignment = Alignment(vertical='top', wrap_text=True)
        c.border = Border(top=fin, bottom=fin, left=fin, right=fin)
    t = ws.cell(r, 5)
    t.fill = PatternFill('solid', fgColor=COUL[x['type']])
    t.font = Font(bold=True, color='FFFFFF')
    if x['a_faire']:
        ws.cell(r, 8).font = Font(bold=True, color='8C2A36')
for col, w in zip('ABCDEFGHIJ', [9, 22, 24, 8, 13, 30, 46, 36, 80, 10]):
    ws.column_dimensions[col].width = w
ws.freeze_panes = 'A2'
ws.auto_filter.ref = ws.dimensions

ws2 = wb.create_sheet('Réels à filmer')
ws2.append(['Semaine', 'Date', 'Réel', 'Durée', 'Son', 'Moment', 'Plan à filmer', 'Texte à l’écran'])
for c in ws2[1]:
    c.font = Font(bold=True, color='FFFFFF')
    c.fill = PatternFill('solid', fgColor='8C2A36')
for x in C:
    if x['type'] != 'Réel':
        continue
    for k, (t, plan, ecran) in enumerate(x['plans']):
        ws2.append([x['semaine'], x['jour'] if k == 0 else '', x['titre'] if k == 0 else '', x['duree'] if k == 0 else '', x['son'] if k == 0 else '', t, plan, ecran])
        for c in ws2[ws2.max_row]:
            c.alignment = Alignment(vertical='top', wrap_text=True)
for col, w in zip('ABCDEFGH', [9, 24, 28, 14, 36, 10, 60, 36]):
    ws2.column_dimensions[col].width = w
ws2.freeze_panes = 'A2'
wb.save(os.path.join(ICI, 'calendrier.xlsx'))
print('ok calendrier.xlsx')
