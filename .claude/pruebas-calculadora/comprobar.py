# Comprueba la calculadora contra una cuenta independiente, hecha con fracciones exactas.
# Uso: python3 comprobar.py calc.json
import json, re, sys
from fractions import Fraction as F
from math import floor

datos = json.load(open(sys.argv[1], encoding='utf-8'))
NB = ' '

def limpio(t): return t.replace(NB, ' ').replace(' ', ' ')

# ---------- 1) Lectura de casillas, según la regla escrita (no según el código de la página) ----------
def leer(txt, mn, mx, entero, miles):
    t = ''.join(ch for ch in txt.strip() if ch not in ' \t\n\r €%').replace('−', '-', 1)
    if miles:
        cuerpo = t[1:] if t[:1] in '+-' else t
        ent, _, dec = cuerpo.partition(',')
        grupos = ent.split('.')
        if len(grupos) > 1 and 1 <= len(grupos[0]) <= 3 and all(g.isascii() and g.isdigit() for g in grupos) and all(len(g) == 3 for g in grupos[1:]) \
           and (',' not in cuerpo or (dec.isascii() and dec.isdigit())):
            t = t.replace('.', '')
    t = t.replace(',', '.', 1)
    m = re.fullmatch(r'([+-]?)(?:([0-9]+)(?:\.([0-9]*))?|\.([0-9]+))(?:[eE]([+-]?[0-9]+))?', t)
    if not m: return {'error': 'vacio'}
    signo, ent, dec, solodec, exp = m.groups()
    cifras = (ent or '0') + '.' + (dec or solodec or '0')
    v = F(cifras) * (F(10) ** int(exp or 0))
    if signo == '-': v = -v
    if abs(v) > F(10) ** 308: return {'error': 'vacio'}      # en la página, un número así es «infinito»
    if entero and v.denominator != 1: return {'error': 'entero'}
    if v < mn: return {'error': 'min'}
    if v > mx: return {'error': 'max'}
    return {'v': float(v)}

fallos_lectura = []
for x in datos['lecturas']:
    txt, mn, mx, entero, miles = x['entrada']
    esperado = leer(txt, mn, mx, entero, miles)
    if esperado != x['salida']: fallos_lectura.append((txt, mn, mx, esperado, x['salida']))

# ---------- 2) La cuenta ----------
def miles_es(n):            # 1234567 -> 1.234.567
    s = str(n); out = ''
    while len(s) > 3: out = '.' + s[-3:] + out; s = s[:-3]
    return s + out
def red(x): return floor(x + F(1, 2))           # redondeo al entero más cercano; el medio, hacia arriba (como la página)
def fmt_eur(unidades, u):   # unidades: céntimos si u == 100, euros si u == 1
    if u == 100: return miles_es(unidades // 100) + ',' + ('%02d' % (unidades % 100)) + ' €'
    return miles_es(unidades) + ' €'
def fmt_bill(euros):        # euros: múltiplo de 1e10
    cent = red(F(abs(euros), 10**10))      # centésimas de billón, redondeadas
    ent, dec = cent // 100, cent % 100
    txt = miles_es(ent) + ((',' + ('%02d' % dec).rstrip('0')) if dec else '')
    return txt + (' billón de €' if cent == 100 else ' billones de €')

def cuenta(P, n, r, c):
    P, r, c = F(P), F(r) / 100, F(c) / 100
    sin = P * (1 + r) ** n; con = P * ((1 + r) * (1 - c)) ** n
    u = 100 if max(sin, con, P) < F('999.995') else 1
    def q(x): return red(x / 10**10) * 10**10 if x >= 10**12 else red(x * u)
    S, K, I = q(sin), q(con), q(P); bS, bK = sin >= 10**12, con >= 10**12
    def t(v, b): return fmt_bill(v) if (b and v != 0) else fmt_eur(abs(v), u)
    def sg(v, b): return ('' if v == 0 else '−' if v < 0 else '+') + t(v, b)
    # si solo «sin comisión» va en billones, la diferencia se resta antes de redondear; si van las dos, se restan las cifras que se ven
    dif = q(sin - con) if (bS and not bK) else max(0, S - K)
    bD = bS and (bK or sin - con >= 10**12)
    return {'tSin': t(S, bS), 'tCon': t(K, bK), 'tDif': t(dif, bD), 'tGanaSin': sg(S - I, bS), 'tGanaCon': sg(K - I, bK),
            'parte': float((sin - con) / sin * 100) if sin > 0 else 0.0, 'sin': sin, 'con': con}
def eco(P):
    cent = red(F(P) * 100)
    return fmt_eur(cent // 100, 1) if cent % 100 == 0 else fmt_eur(cent, 100)

claves = ['tSin', 'tCon', 'tDif', 'tGanaSin', 'tGanaCon']
iguales = 0; distintos = []; parte_mal = []; eco_mal = []; propiedades = []
for k in datos['casos']:
    e = cuenta(k['P'], k['n'], k['r'], k['c'])
    dif = [c for c in claves if limpio(k[c]) != e[c]]
    if dif: distintos.append((k, e, dif))
    else: iguales += 1
    if abs(k['parte'] - e['parte']) > 1e-9: parte_mal.append((k, e['parte']))
    if limpio(k['eco']) != eco(k['P']): eco_mal.append((k['P'], k['eco'], eco(k['P'])))
    # propiedades que tienen que cumplirse siempre
    if e['con'] > e['sin']: propiedades.append(('con > sin', k))
    if F(k['c']) == 0 and limpio(k['tDif']) not in ('0 €', '0,00 €'): propiedades.append(('sin comisión y hay diferencia', k))
    cero = limpio(k['tGanaSin']) in ('0 €', '0,00 €')   # una pérdida o ganancia de menos de medio céntimo se ve como 0,00 €
    if F(k['r']) < 0 and not cero and not k['tGanaSin'].startswith('−'): propiedades.append(('rentabilidad negativa sin signo menos', k))
    if F(k['r']) > 0 and not cero and not k['tGanaSin'].startswith('+'): propiedades.append(('rentabilidad positiva sin signo más', k))
    if F(k['r']) == 0 and k['tGanaSin'][0] in '+−': propiedades.append(('rentabilidad cero con signo', k))
    if k['tGanaCon'].startswith('+') and k['tGanaSin'].startswith('−'): propiedades.append(('con comisión gana y sin comisión pierde', k))

# ¿Las diferencias son solo el último dígito, por estar justo en la frontera del redondeo?
def cerca_de_frontera(k, e):
    u = 100 if max(e['sin'], e['con'], F(k['P'])) < F('999.995') else 1
    for x in (e['sin'], e['con']):
        paso = F(10**10) if x >= 10**12 else F(1, u)
        resto = (x / paso) % 1
        if abs(resto - F(1, 2)) < F(1, 10**6): return True
    return False
frontera = [d for d in distintos if cerca_de_frontera(d[0], d[1])]
de_verdad = [d for d in distintos if not cerca_de_frontera(d[0], d[1])]

print('LECTURA DE CASILLAS: %d probadas, %d fallos' % (len(datos['lecturas']), len(fallos_lectura)))
for x in fallos_lectura[:20]: print('   ', x)
print('CUENTAS: %d probadas' % len(datos['casos']))
print('   iguales, cifra a cifra, en los cinco importes: %d' % iguales)
print('   distintas solo por estar en la frontera exacta del redondeo: %d' % len(frontera))
print('   distintas de verdad: %d' % len(de_verdad))
for k, e, dif in (de_verdad + frontera)[:12]:
    print('    P=%s n=%s r=%s c=%s' % (k['P'], k['n'], k['r'], k['c']), {c: (limpio(k[c]), e[c]) for c in dif})
print('   porcentaje «te falta un X %%» distinto: %d' % len(parte_mal))
print('   eco del dinero puesto distinto: %d' % len(eco_mal), eco_mal[:5])
print('   propiedades incumplidas: %d' % len(propiedades), propiedades[:5])
sys.exit(1 if (fallos_lectura or de_verdad or parte_mal or eco_mal or propiedades) else 0)
